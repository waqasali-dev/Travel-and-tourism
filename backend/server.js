import express from 'express';
import pg from 'pg';
import bcrypt from 'bcrypt';
import cors from 'cors';

const app = express();
app.use(express.json());
const Pool = pg.Pool;

app.use(cors({
    // let's allow all the localhost links and only localhost links
    origin: `*`,
    credentials: true
}));

const db = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'tour_company',
    password: 'postgres',
    port: 5432,
});

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.post("/api/users/signup", async (req, res) => {
    const { name, identifier, password } = req.body;
    console.log(identifier);

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING *";
    const values = [name, identifier, hashedPassword];

    try {
        const result = await db.query(query, values);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Failed to create user" });
    }
});

app.post("/api/users/login", async (req, res) => {
    const { identifier, password } = req.body;
    console.log(identifier);

    const query = "SELECT * FROM users WHERE email = $1";
    const values = [identifier];

    try {
        const result = await db.query(query, values);
        if (result.rows.length === 0) {
            res.status(401).json({ error: "User not found" });
            return;
        }

        const user = result.rows[0];
        const isPasswordValid = await bcrypt.compare(password, user.password_hash);
        if (!isPasswordValid) {
            res.status(401).json({ error: "Invalid password" });
            return;
        }

        res.status(200).json(user);
    } catch (error) {
        console.error("Error logging in user:", error);
        res.status(500).json({ error: "Failed to log in user" });
    }
});

app.get("/api/tours", async (req, res) => {
    const query = `
        SELECT
            t.id AS tour_id,
            t.slug,
            t.title,
            t.route_summary,
            t.travel_style,
            t.accommodation_tier,
            t.rating,
            t.review_count,
            t.duration_days,
            t.duration_nights,
            t.destination_valley,
            t.price_per_person_pkr,
            t.hero_image_url,
            meals.meals_included,
            dep.departure_id,
            dep.departure_date,
            dep.return_date,
            dep.max_spots,
            dep.remaining_spots
        FROM tours t

        -- next upcoming departure (one with free seats comes first)
        LEFT JOIN LATERAL (
            SELECT
                td.id AS departure_id,
                td.departure_date::text AS departure_date,
                td.return_date::text AS return_date,
                td.total_seats AS max_spots,
                CASE
                    WHEN td.status = 'sold_out' THEN 0
                    ELSE GREATEST(td.total_seats - td.booked_seats, 0)
                END AS remaining_spots
            FROM tour_departures td
            WHERE td.tour_id = t.id
              AND td.departure_date >= CURRENT_DATE
              AND td.status IN ('open', 'filling_fast', 'sold_out')
            ORDER BY
                (td.status <> 'sold_out' AND td.booked_seats < td.total_seats) DESC,
                td.departure_date
            LIMIT 1
        ) dep ON TRUE

        -- most common meal plan in the itinerary
        LEFT JOIN LATERAL (
            SELECT mode() WITHIN GROUP (ORDER BY meals_included) AS meals_included
            FROM tour_itinerary_days
            WHERE tour_id = t.id
        ) meals ON TRUE

        WHERE t.is_active = TRUE
        ORDER BY t.id;
    `;

    try {
        const result = await db.query(query);
        res.status(200).json({ data: result.rows });
    } catch (error) {
        console.error("Error fetching tours:", error);
        res.status(500).json({ message: "Failed to fetch tours" });
    }
});

app.get("api/admin/customer_queries", (req, res) => {
    const query = `select *  from customer_queries`
    console.log(query);
})

app.post("/api/queries", async (req, res) => {
    const clean = (value) => (typeof value === "string" ? value.trim() : "");

    const name = clean(req.body?.name);
    const contact = clean(req.body?.contact);
    const issue = clean(req.body?.issue);
    const message = clean(req.body?.message);

    const allowedIssues = ["General inquiry", "Quote request", "Feedback", "Other"];

    if (!name || !contact || !message || !allowedIssues.includes(issue)) {
        return res.status(400).json({ message: "Please fill in all fields." });
    }

    if (name.length > 140 || contact.length > 180 || message.length > 3000) {
        return res.status(400).json({ message: "One of the fields is too long." });
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone =
        /^\+?[\d\s()-]{7,30}$/.test(contact) && contact.replace(/\D/g, "").length >= 7;

    if (!isEmail && !isPhone) {
        return res.status(400).json({ message: "Enter a valid email or WhatsApp number." });
    }

    const queryCode = `QRY-${crypto.randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase()}`;

    const query = `
        INSERT INTO customer_queries
            (query_code, sender_name, sender_email, sender_whatsapp,
             issue_category, subject, message_body)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING id, query_code, status, created_at;
    `;

    const values = [
        queryCode,
        name,
        isEmail ? contact.toLowerCase() : null,
        isEmail ? null : contact,
        issue,
        `${issue} from ${name}`.slice(0, 200),
        message,
    ];

    try {
        const result = await db.query(query, values);
        res.status(201).json({ data: result.rows[0] });
    } catch (error) {
        console.error("Error saving query:", error);
        res.status(500).json({ message: "Could not save your inquiry." });
    }
});

app.post("/api/custom-requests", async (req, res) => {
    const clean = (value) => (typeof value === "string" ? value.trim() : "");
    const isWhole = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
    const fail = (message) => res.status(400).json({ message });

    const places = {
        hunza: "Hunza",
        skardu: "Skardu",
        swat: "Swat",
        naran: "Naran",
        "fairy-meadows": "Fairy Meadows",
    };
    const tiers = { standard: "Standard", deluxe: "Deluxe", luxury: "Luxury" };
    const transports = {
        sedan: "Sedan / 4x4 Prado",
        "grand-cabin": "Toyota Grand Cabin",
        coaster: "Saloon Coaster",
    };

    const body = req.body || {};
    const name = clean(body.fullName);
    const email = clean(body.email).toLowerCase();
    const whatsapp = clean(body.whatsapp);
    const notes = clean(body.notes);
    const month = clean(body.month);
    const days = Number(body.days);
    const adults = Number(body.adults);
    const kids = Number(body.kids);
    const selected = Array.isArray(body.selectedDestinations) ? body.selectedDestinations : [];
    const stays = Array.isArray(body.stays) ? body.stays : [];

    if (!name || name.length > 140) return fail("Please enter your name.");
    if (email.length > 180 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return fail("Please enter a valid email.");
    }
    if (!/^\+?[\d\s()-]{7,30}$/.test(whatsapp) || whatsapp.replace(/\D/g, "").length < 7) {
        return fail("Please enter a valid WhatsApp number.");
    }
    if (!selected.length || !selected.every((id) => Object.hasOwn(places, id))) {
        return fail("Please select at least one destination.");
    }
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return fail("Please select a month.");
    if (!isWhole(days, 1, 30) || !isWhole(adults, 1, 50) || !isWhole(kids, 0, 50)) {
        return fail("Please check the number of days and travelers.");
    }
    if (!Object.hasOwn(tiers, body.hotelTier) || !Object.hasOwn(transports, body.transportType)) {
        return fail("Please select a hotel tier and transport type.");
    }
    if (notes.length > 3000 || stays.length > 30) return fail("Your request is too long.");

    const blocks = [];
    for (const stay of stays) {
        const from = Number(stay?.from);
        const to = Number(stay?.to);
        const planNotes = clean(stay?.notes);

        if (!Object.hasOwn(places, stay?.location)) return fail("Please select a location for every stay.");
        if (!isWhole(from, 1, days) || !isWhole(to, from, days)) {
            return fail(`Each stay must fall within your ${days}-day trip.`);
        }
        if (planNotes.length > 1000) return fail("Stay notes are too long.");

        blocks.push({
            day_from: from,
            day_to: to,
            location_name: places[stay.location],
            plan_notes: planNotes,
        });
    }

    const requestCode = `REQ-${crypto.randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase()}`;

    // The table has no adults/kids columns, so keep that detail in the notes
    const specialNotes = [
        `Adults: ${adults}, Kids: ${kids}`,
        `Tentative month: ${month}, Days: ${days}`,
        notes,
    ].filter(Boolean).join("\n");

    const query = `
        WITH new_request AS (
            INSERT INTO custom_tour_requests
                (request_code, customer_name, customer_email, customer_whatsapp,
                 destinations_csv, travelers_count, start_date, end_date,
                 hotel_tier, transport_preference, special_notes)
            VALUES
                ($1, $2, $3, $4, $5, $6,
                 GREATEST($7::date, CURRENT_DATE),
                 GREATEST($7::date, CURRENT_DATE) + ($8::int - 1),
                 $9, $10, $11)
            RETURNING id, request_code, status
        ),
        new_blocks AS (
            INSERT INTO custom_request_itinerary_blocks
                (request_id, day_from, day_to, location_name, plan_notes)
            SELECT r.id, s.day_from, s.day_to, s.location_name, s.plan_notes
            FROM new_request r
            CROSS JOIN jsonb_to_recordset($12::jsonb)
                AS s(day_from smallint, day_to smallint, location_name text, plan_notes text)
        )
        SELECT * FROM new_request;
    `;

    const values = [
        requestCode,
        name,
        email,
        whatsapp,
        [...new Set(selected)].map((id) => places[id]).join(", "),
        adults + kids,
        `${month}-01`,
        days,
        tiers[body.hotelTier],
        transports[body.transportType],
        specialNotes,
        JSON.stringify(blocks),
    ];

    try {
        const result = await db.query(query, values);
        res.status(201).json({ data: result.rows[0] });
    } catch (error) {
        console.error("Error saving custom request:", error);
        res.status(500).json({ message: "Could not save your request." });
    }
});


app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
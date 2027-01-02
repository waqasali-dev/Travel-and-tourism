import express from 'express';
import pg from 'pg';
import bcrypt from 'bcrypt';
import cors from 'cors';
import "dotenv/config";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import rateLimit from "express-rate-limit";
import { sendWhatsApp } from "./whatsapp.js";
import { buildOtpEmail, buildReplyEmail, buildQuoteEmail } from "./emailTemplate.js";

const app = express();
app.use(express.json());
const Pool = pg.Pool;

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: "Too many requests from this IP, please try again after an hour",
});

const mailer = nodemailer.createTransport({
    service: "gmail",
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
});

app.use("/api/users/login", limiter);
app.use("/api/users/signup", limiter);
app.use("/api/admin/send-otp", limiter);
app.use("/api/admin/reset-password", limiter);

app.use(cors({
    origin: `*`,
    credentials: true
}));

function checkAdmin(req, res, next) {
    const token = (req.headers.authorization || "").replace("Bearer ", "");

    try {
        jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        res.status(401).json({ message: "Please log in again." });
    }
}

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

app.get("/api/tours/:slug", async (req, res) => {
    const query = `
        SELECT
            t.*,
            dep.departure_id,
            dep.departure_date,
            dep.return_date,
            dep.max_spots,
            dep.booked_seats,
            dep.remaining_spots,
            dep.vehicle_type
        FROM tours t
        LEFT JOIN LATERAL (
            SELECT
                td.id AS departure_id,
                td.departure_date::text AS departure_date,
                td.return_date::text AS return_date,
                td.total_seats AS max_spots,
                td.booked_seats,
                CASE
                    WHEN td.status = 'sold_out' THEN 0
                    ELSE GREATEST(td.total_seats - td.booked_seats, 0)
                END AS remaining_spots,
                td.vehicle_type
            FROM tour_departures td
            WHERE td.tour_id = t.id
              AND td.departure_date >= CURRENT_DATE
              AND td.status IN ('open', 'filling_fast', 'sold_out')
            ORDER BY
                (td.status <> 'sold_out' AND td.booked_seats < td.total_seats) DESC,
                td.departure_date
            LIMIT 1
        ) dep ON TRUE
        WHERE t.slug = $1 AND t.is_active = TRUE
    `;

    try {
        const { rows } = await db.query(query, [req.params.slug]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "Tour not found" });
        }
        const tour = rows[0];

        const itinerary = await db.query(
            `SELECT day_number, day_title, description, overnight_hotel, meals_included
             FROM tour_itinerary_days
             WHERE tour_id = $1
             ORDER BY day_number`,
            [tour.id]
        );

        res.status(200).json({ data: { ...tour, itinerary: itinerary.rows } });
    } catch (error) {
        console.error("Error fetching tour:", error);
        res.status(500).json({ message: "Failed to fetch tour" });
    }
});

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

app.post("/api/admin/login", limiter, async (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");

    try {
        const result = await db.query(
            "SELECT id FROM admins WHERE email = $1 AND password_hash = crypt($2, password_hash)",
            [email, password]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({ message: "Wrong email or password." });
        }

        const token = jwt.sign(
            { adminId: result.rows[0].id },
            process.env.JWT_SECRET,
            { expiresIn: "8h" }
        );

        res.json({ token });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error." });
    }
});

app.post("/api/admin/send-otp", limiter, async (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const otp = String(crypto.randomInt(100000, 1000000)); // 6 digits

    try {
        const admin = await db.query("SELECT id FROM admins WHERE email = $1", [email]);

        if (admin.rows.length === 0) {
            return res.status(400).json({ message: "Invalid email." });
        }

        const saved = await db.query(
            `UPDATE admins
             SET otp_hash = crypt($1, gen_salt('bf')),
                 otp_expires_at = NOW() + INTERVAL '10 minutes',
                 otp_attempts = 0
             WHERE email = $2
               AND (otp_expires_at IS NULL OR otp_expires_at < NOW() + INTERVAL '9 minutes')
             RETURNING id`,
            [otp, email]
        );

        if (saved.rows.length === 0) {
            return res.status(429).json({ message: "Please wait 1 minute before asking for a new code." });
        }

        const emailContent = buildOtpEmail({ otp });
        await mailer.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Your password reset code",
            text: emailContent.text,
            html: emailContent.html,
        });

        res.json({ message: "A code has been sent to your email." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not send the code." });
    }
});

app.post("/api/admin/reset-password", limiter, async (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const otp = String(req.body.otp || "").trim();
    const newPassword = String(req.body.newPassword || "");

    if (newPassword.length < 8 || newPassword.length > 72) {
        return res.status(400).json({ message: "Password must be 8 to 72 characters." });
    }

    try {
        const result = await db.query(
            `UPDATE admins
             SET otp_attempts = otp_attempts + 1
             WHERE email = $1 AND otp_expires_at > NOW() AND otp_attempts < 5
             RETURNING id, otp_hash = crypt($2, otp_hash) AS is_correct`,
            [email, otp]
        );

        if (result.rows.length === 0 || !result.rows[0].is_correct) {
            return res.status(400).json({ message: "Wrong or expired code." });
        }

        await db.query(
            `UPDATE admins
             SET password_hash = crypt($1, gen_salt('bf', 10)),
                 otp_hash = NULL, otp_expires_at = NULL, otp_attempts = 0
             WHERE id = $2`,
            [newPassword, result.rows[0].id]
        );

        res.json({ message: "Password changed. You can log in now." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error." });
    }
});

app.get("/api/admin/queries", checkAdmin, async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM customer_queries ORDER BY created_at DESC");
        res.json({ data: result.rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not load queries." });
    }
});

app.patch("/api/admin/queries/:code/status", checkAdmin, async (req, res) => {
    const status = req.body.status;

    if (status !== "open" && status !== "replied") {
        return res.status(400).json({ message: "Wrong status." });
    }

    try {
        await db.query("UPDATE customer_queries SET status = $1 WHERE query_code = $2", [status, req.params.code]);
        res.json({ message: "Status updated." });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not update status." });
    }
});

app.post("/api/admin/queries/:code/reply", checkAdmin, async (req, res) => {
    const reply = String(req.body.reply || "").trim();
    const opsNote = String(req.body.opsNote || "").trim();
    const channel = req.body.channel;

    if (!reply) {
        return res.status(400).json({ message: "Please write a reply." });
    }

    try {
        const found = await db.query("SELECT * FROM customer_queries WHERE query_code = $1", [req.params.code]);
        const query = found.rows[0];

        if (!query) {
            return res.status(404).json({ message: "Query not found." });
        }

        if (channel !== "WhatsApp Only") {
            if (!query.sender_email) {
                return res.status(400).json({ message: "No email for this customer. Choose WhatsApp Only." });
            }
            const emailContent = buildReplyEmail({
                name: query.sender_name,
                code: query.query_code,
                reply,
            });
            await mailer.sendMail({
                from: process.env.EMAIL_USER,
                to: query.sender_email,
                subject: `Reply to your inquiry (${query.query_code})`,
                text: emailContent.text,
                html: emailContent.html,
            });
        }

        if (channel !== "Email Only" && !query.sender_whatsapp) {
            if (channel === "WhatsApp Only") {
                return res.status(400).json({ message: "No WhatsApp number. Choose Email Only." });
            }
        }

        await db.query(
            `UPDATE customer_queries
             SET admin_reply = $1, ops_note = $2, status = 'replied', replied_at = NOW()
             WHERE query_code = $3`,
            [reply, opsNote, query.query_code]
        );

        let whatsappSent = false;

        if (req.body.channel !== "Email Only") {
            const found = await db.query("SELECT sender_whatsapp FROM customer_queries WHERE query_code = $1", [req.params.code]);
            whatsappSent = await sendWhatsApp(found.rows[0].sender_whatsapp, req.body.reply);
        }
        res.json({ message: "Reply saved.", whatsappSent });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not send the reply." });
    }
});

app.get("/api/admin/tours", checkAdmin, async (req, res) => {
    const query = `
        SELECT
            t.id, t.slug, t.title, t.route_summary, t.destination_valley,
            t.duration_days, t.duration_nights, t.price_per_person_pkr,
            t.hero_image_url, t.accommodation_tier, t.rating, t.review_count, t.is_active,
            meals.meals_included,
            next.max_spots, next.spots_left, next.status AS departure_status,
            totals.departures, totals.booked, totals.seats,
            totals.first_date, totals.last_date
        FROM tours t

        -- the next departure of this tour
        LEFT JOIN LATERAL (
            SELECT total_seats AS max_spots, status,
                   CASE WHEN status = 'sold_out' THEN 0
                        ELSE GREATEST(total_seats - booked_seats, 0) END AS spots_left
            FROM tour_departures
            WHERE tour_id = t.id AND departure_date >= CURRENT_DATE
              AND status IN ('open', 'filling_fast', 'sold_out')
            ORDER BY (status <> 'sold_out' AND booked_seats < total_seats) DESC, departure_date
            LIMIT 1
        ) next ON TRUE

        -- totals of all upcoming departures of this tour
        LEFT JOIN LATERAL (
            SELECT COUNT(*)::int AS departures,
                   COALESCE(SUM(booked_seats), 0)::int AS booked,
                   COALESCE(SUM(total_seats), 0)::int AS seats,
                   MIN(departure_date)::text AS first_date,
                   MAX(departure_date)::text AS last_date
            FROM tour_departures
            WHERE tour_id = t.id AND departure_date >= CURRENT_DATE
              AND status <> 'cancelled'
        ) totals ON TRUE

        -- the most common meal plan
        LEFT JOIN LATERAL (
            SELECT mode() WITHIN GROUP (ORDER BY meals_included) AS meals_included
            FROM tour_itinerary_days
            WHERE tour_id = t.id
        ) meals ON TRUE

        ORDER BY t.id
    `;

    try {
        const result = await db.query(query);
        res.json({ data: result.rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not load tours." });
    }
});

app.get("/api/admin/custom-requests", checkAdmin, async (req, res) => {
    try {
        const requests = await db.query(
            `SELECT *, start_date::text AS start_text, end_date::text AS end_text
             FROM custom_tour_requests
             ORDER BY created_at DESC`
        );
        const blocks = await db.query(
            "SELECT * FROM custom_request_itinerary_blocks ORDER BY day_from, id"
        );

        res.json({ requests: requests.rows, blocks: blocks.rows });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not load requests." });
    }
});

app.post("/api/admin/custom-requests/:code/quote", checkAdmin, async (req, res) => {
    const price = Number(req.body.price);
    const stays = req.body.stays || [];
    const inclusions = String(req.body.inclusions || "").trim();

    if (!Number.isInteger(price) || price <= 0 || price > 10000000) {
        return res.status(400).json({ message: "Enter a valid price." });
    }
    if (stays.length === 0) {
        return res.status(400).json({ message: "Add at least one day range." });
    }
    for (const stay of stays) {
        const from = Number(stay.from);
        const to = Number(stay.to);
        const daysOk = Number.isInteger(from) && Number.isInteger(to) && from >= 1 && to >= from && to <= 60;
        const textOk = stay.title?.trim() && stay.title.length <= 140 && stay.description?.trim();

        if (!daysOk || !textOk) {
            return res.status(400).json({ message: "Every day range needs correct days, a title and a description." });
        }
    }

    try {
        const found = await db.query(
            "SELECT * FROM custom_tour_requests WHERE request_code = $1",
            [req.params.code]
        );
        const request = found.rows[0];

        if (!request || request.status !== "pending_quote") {
            return res.status(400).json({ message: "This request is not waiting for a quote." });
        }

        const total = price * request.travelers_count;
        const deposit = Math.round(total * 0.3);

        await db.query(
            "DELETE FROM custom_request_itinerary_blocks WHERE request_id = $1 AND created_by_role = 'admin'",
            [request.id]
        );

        let plan = "";

        for (const stay of stays) {
            await db.query(
                `INSERT INTO custom_request_itinerary_blocks
                    (request_id, day_from, day_to, location_name, plan_notes, hotel, meals, created_by_role)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, 'admin')`,
                [request.id, stay.from, stay.to, stay.title.trim(), stay.description.trim(), stay.hotel, stay.meals]
            );

            plan += `Days ${stay.from}-${stay.to}: ${stay.title}\n${stay.description}\n`;
            plan += `Hotel: ${stay.hotel || "-"} | Meals: ${stay.meals || "-"}\n\n`;
        }

        const emailContent = buildQuoteEmail({
            name: request.customer_name,
            code: request.request_code,
            plan,
            inclusions,
            price,
            total,
            deposit,
            travelers: request.travelers_count,
        });
        await mailer.sendMail({
            from: process.env.EMAIL_USER,
            to: request.customer_email,
            subject: `Your custom tour quote (${request.request_code})`,
            text: emailContent.text,
            html: emailContent.html,
        });

        await db.query(
            `UPDATE custom_tour_requests
             SET quote_per_person_pkr = $1, total_quote_pkr = $2, quote_inclusions = $3,
                 status = 'quote_sent', updated_at = NOW()
             WHERE id = $4`,
            [price, total, inclusions, request.id]
        );

        const userFound = await db.query(
            "SELECT customer_name, customer_whatsapp, total_quote_pkr FROM custom_tour_requests WHERE request_code = $1",
            [req.params.code]
        );
        const row = userFound.rows[0];

        const whatsappSent = await sendWhatsApp(
            row.customer_whatsapp,
            `Hello ${row.customer_name}, we have emailed your tour quote (${req.params.code}). Total: PKR ${Number(row.total_quote_pkr).toLocaleString("en-US")}.`
        );

        res.json({ message: "Quote emailed to the customer.", whatsappSent });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Could not send the quote." });
    }
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
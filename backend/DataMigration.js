import pg from "pg";

const con = new pg.Client({
    host: "localhost",
    port: 5432,
    user: "postgres",
    password: "postgres",
    database: "tour_company"
});

// const tours = [
//     {
//         slug: "hunza-skardu-tour-12-days-11-nights",
//         title: "Hunza & Skardu Tour (12 Days / 11 Nights)",
//         destination_valley: "Gilgit-Baltistan",
//         route_summary: "Islamabad → Naran → Hunza → Skardu → Islamabad",
//         duration_days: 12,
//         duration_nights: 11,
//         max_group_size: 14,
//         guide_languages: "English & Urdu",
//         start_end_city: "Islamabad",
//         accommodation_tier: "Deluxe Lodges",
//         travel_style: "Easy / Family",
//         price_per_person_pkr: 165000,
//         deposit_percent: 30,
//         rating: 4.9,
//         review_count: 0,
//         overview_text: "Experience the magic of Hunza Valley and Skardu on this comprehensive 12-day journey. Explore ancient forts, turquoise lakes, and breathtaking mountain vistas.",
//         hero_image_url: "https://ychef.files.bbci.co.uk/1280x720/p0lkwzv4.jpg",
//         gallery_images_json: [
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7kmrUEj8bglEIgXDzM-r211IyOUhXs5Ll71eZZbRIRA&s=10" },
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaHGaQg8Fra80Yhf2xLMbxG8V59WvtVHw0Nz0kOPZr_TSRB3l95f5amHj5&s=10" },
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSkPqJGi-8NcOFtxaUZ1gz6Rh9mLxkEKB4OUlroAgBJCHxfmbl24j3pTrj&s=10" }
//         ],
//         highlights_json: [
//             "Attabad Lake",
//             "Altit Fort & Royal Gardens",
//             "Passu Cones"
//         ],
//         included_json: [
//             "Accommodation",
//             "Meals",
//             "Transport"
//         ],
//         excluded_json: [
//             "Personal Expenses",
//             "Tips"
//         ],
//         is_active: true
//     },
//     {
//         slug: "swat-valley-tour-7-days-6-nights",
//         title: "Swat Valley Tour (7 Days / 6 Nights)",
//         destination_valley: "Khyber Pakhtunkhwa",
//         route_summary: "Islamabad → Mingora → Kalam → Malam Jabba → Islamabad",
//         duration_days: 7,
//         duration_nights: 6,
//         max_group_size: 12,
//         guide_languages: "English & Urdu",
//         start_end_city: "Islamabad",
//         accommodation_tier: "Standard Hotels",
//         travel_style: "Moderate / Adventure",
//         price_per_person_pkr: 95000,
//         deposit_percent: 30,
//         rating: 4.8,
//         review_count: 0,
//         overview_text: "Discover the lush landscapes and rich culture of Swat Valley on this 7-day adventure. Visit alpine lakes, ancient Buddhist sites, and enjoy the hospitality of local communities.",
//         hero_image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDM7lwnqQdO16PFt8bWfD0NhfcehkTmk3Op-pQG7_GHz1KitaCKfr4mQW&s=10",
//         gallery_images_json: [
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXlA4e8T6Y9SbyOFNlflSykQPeg76FiBV6RJOMb0fnR2C46Y667sjhHV8&s=10" },
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkmdkg9T9vrOW4ecEkHqlVvgs5Ek0Hjrvizs404k_R1bVndrpZflpi6FG-&s=10" },
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlowMPKzPbnXbukZa7vXCsVy8bWI260eZxau80ndKji_tbHiIgriMiZjE0&s=10" }
//         ],
//         highlights_json: [
//             "Mahodand Lake",
//             "Malam Jabba",
//             "Ushu Forest"
//         ],
//         included_json: [
//             "Accommodation",
//             "Meals",
//             "Transport"
//         ],
//         excluded_json: [
//             "Personal Expenses",
//             "Tips"
//         ],
//         is_active: true
//     },
//     {
//         slug: "fairy-meadows-tour-5-days-4-nights",
//         title: "Fairy Meadows Tour (5 Days / 4 Nights)",
//         destination_valley: "Gilgit-Baltistan",
//         route_summary: "Islamabad → Raikot Bridge → Fairy Meadows → Islamabad",
//         duration_days: 5,
//         duration_nights: 4,
//         max_group_size: 10,
//         guide_languages: "English & Urdu",
//         start_end_city: "Islamabad",
//         accommodation_tier: "Camping / Tents",
//         travel_style: "Challenging / Adventure",
//         price_per_person_pkr: 75000,
//         deposit_percent: 30,
//         rating: 4.7,
//         review_count: 0,
//         overview_text: "Embark on a thrilling adventure to Fairy Meadows, the gateway to Nanga Parbat. Enjoy breathtaking views, alpine meadows, and the serenity of nature on this 5-day trek.",
//         hero_image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiJuC9Yb8PVl3koJNQ81HJsDa988_CkN70cEVizzHQAQ&s=10",
//         gallery_images_json: [
//             { url: "https://www.gowithguide.pk/images/blog/raikot-bridge-indus-karakoram-highway.webp" },
//             { url: "https://ik.imagekit.io/traversepakistan/packages/northern-pakistan-grand-tour/cover.jpg?tr=w-3840,q-70,f-auto" },
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS92tjJCyZ4CEn5DFxZfFuZrRmwCsn8cUByHDa_Od6FHVUgHG75lYHG0cQu&s=10" }
//         ],
//         highlights_json: [
//             "Nanga Parbat Viewpoint",
//             "Raikot Bridge & Jeep Track",
//             "Beyal Camp"
//         ],
//         included_json: [
//             "Accommodation",
//             "Meals",
//             "Transport"
//         ],
//         excluded_json: [
//             "Personal Expenses",
//             "Tips"
//         ],
//         is_active: true
//     },
//     {
//         slug: "deosai-plateau-tour-4-days-3-nights",
//         title: "Deosai Plateau Tour (4 Days / 3 Nights)",
//         destination_valley: "Gilgit-Baltistan",
//         route_summary: "Skardu → Deosai National Park → Skardu",
//         duration_days: 4,
//         duration_nights: 3,
//         max_group_size: 8,
//         guide_languages: "English & Urdu",
//         start_end_city: "Skardu",
//         accommodation_tier: "Camping / Tents",
//         travel_style: "Moderate / Adventure",
//         price_per_person_pkr: 60000,
//         deposit_percent: 30,
//         rating: 4.6,
//         review_count: 0,
//         overview_text: "Explore the breathtaking Deosai Plateau, known as the Land of Giants. Witness the unique wildlife, alpine lakes, and vast meadows on this unforgettable 4-day adventure.",
//         hero_image_url: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Sheoser_lake_deosai_national_park.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original",
//         gallery_images_json: [
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE1XjAo_E2pPoE8fQBHDHvMH1k1H5L2UfHJ0cjqCg6WVB6oQKSWqoOaNk&s=10" },
//             { url: "https://i.natgeofe.com/n/10544187-7223-4de4-a6b9-1562d6ea1de4/KJ_8_asset.jpg" },
//             { url: "https://media.istockphoto.com/id/1550114537/photo/south-downs-landscape.jpg?s=612x612&w=0&k=20&c=_cpeP8Cm3fwnFKLKlqR-O_57dUd8-1MaJaN85pnW5a8=" }
//         ],
//         highlights_json: [
//             "Sheosar Lake",
//             "Bara Pani",
//             "Himalayan Brown Bear Habitat"
//         ],
//         included_json: [
//             "Accommodation",
//             "Meals",
//             "Transport"
//         ],
//         excluded_json: [
//             "Personal Expenses",
//             "Tips"
//         ],
//         is_active: true
//     },
//     {
//         slug: "chitral-tour-6-days-5-nights",
//         title: "Chitral Tour (6 Days / 5 Nights)",
//         destination_valley: "Khyber Pakhtunkhwa",
//         route_summary: "Islamabad → Chitral → Kalash Valleys → Shandur Pass → Islamabad",
//         duration_days: 6,
//         duration_nights: 5,
//         max_group_size: 12,
//         guide_languages: "English & Urdu",
//         start_end_city: "Islamabad",
//         accommodation_tier: "Standard Hotels",
//         travel_style: "Moderate / Cultural",
//         price_per_person_pkr: 85000,
//         deposit_percent: 30,
//         rating: 4.8,
//         review_count: 0,
//         overview_text: "Experience the unique culture and stunning landscapes of Chitral on this 6-day tour. Visit the Kalash Valleys, witness traditional festivals, and enjoy the scenic beauty of the Hindu Kush.",
//         hero_image_url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFemJuPmmMyyJ4MsGUOLCdFAOFDPudMVhe8yEcSFNij-cjEUFKc6GQQxc&s=10",
//         gallery_images_json: [
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTImIQHt-4lWwU4UJide8wYjvLLkkkPNaF2jYLghuaCjmeFiHRQC8G16CKb&s=10" },
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwDNvOyOrGNxfV7ZlJqunnQdMZjDB7QSynHK3KAb5CKGyhKMqayoSDXfU&s=10" },
//             { url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtD36E8S9tQSULn71LHctjGMGGvTBhHsxLQa8i-C-4AuKvN1EPe4bKrJHy&s=10" }
//         ],
//         highlights_json: [
//             "Kalash Valleys",
//             "Shandur Polo Ground",
//             "Chitral Fort & Shahi Mosque"
//         ],
//         included_json: [
//             "Accommodation",
//             "Meals",
//             "Transport"
//         ],
//         excluded_json: [
//             "Personal Expenses",
//             "Tips"
//         ],
//         is_active: true
//     }
// ];

// const addToursToDatabase = async () => {
//     await con.connect();
//     console.log("Connected to database");

//     const query = `
//         INSERT INTO tours (
//             slug, title, destination_valley, route_summary, duration_days, duration_nights,
//             max_group_size, guide_languages, start_end_city, accommodation_tier, travel_style,
//             price_per_person_pkr, deposit_percent, rating, review_count, overview_text,
//             hero_image_url, gallery_images_json, highlights_json, included_json,
//             excluded_json, is_active
//         ) VALUES (
//             $1, $2, $3, $4, $5, $6,
//             $7, $8, $9, $10, $11,
//             $12, $13, $14, $15, $16,
//             $17, $18::jsonb, $19::jsonb, $20::jsonb,
//             $21::jsonb, $22
//         )
//         ON CONFLICT (slug) DO NOTHING
//     `;

//     try {
//         for (const tour of tours) {
//             const values = [
//                 tour.slug,
//                 tour.title,
//                 tour.destination_valley,
//                 tour.route_summary,
//                 tour.duration_days,
//                 tour.duration_nights,
//                 tour.max_group_size,
//                 tour.guide_languages,
//                 tour.start_end_city,
//                 tour.accommodation_tier,
//                 tour.travel_style,
//                 tour.price_per_person_pkr,
//                 tour.deposit_percent,
//                 tour.rating,
//                 tour.review_count,
//                 tour.overview_text,
//                 tour.hero_image_url,
//                 JSON.stringify(tour.gallery_images_json),
//                 JSON.stringify(tour.highlights_json),
//                 JSON.stringify(tour.included_json),
//                 JSON.stringify(tour.excluded_json),
//                 tour.is_active
//             ];

//             await con.query(query, values);
//             console.log(`Tour "${tour.title}" processed`);
//         }
//         console.log("All tours added to database");
//     } finally {
//         await con.end();
//     }
// };

// addToursToDatabase().catch((err) => {
//     console.error("Error adding tours to database", err);
//     process.exitCode = 1;
// });

// const tourDeparture = [
//     {
//         id: "1",
//         tour_id: 1,
//         departure_date: "2022-01-01",
//         return_date: "2022-01-10",
//         total_seats: 10,
//         booked_seats: 0,
//         vehicle_type: "Toyota Coaster"
//     }, {
//         id: "2",
//         tour_id: 2,
//         departure_date: "2022-01-03",
//         return_date: "2022-01-15",
//         total_seats: 14,
//         booked_seats: 3,
//         vehicle_type: "Toyota Hiace Grand Cabin"
//     },
//     {
//         id: "3",
//         tour_id: 3,
//         departure_date: "2022-01-02",
//         return_date: "2022-01-13",
//         total_seats: 16,
//         booked_seats: 5,
//         vehicle_type: "Toyota Coaster"
//     }, {
//         id: "4",
//         tour_id: 4,
//         departure_date: "2022-01-06",
//         return_date: "2022-01-15",
//         total_seats: 11,
//         booked_seats: 8,
//         vehicle_type: "Toyota Grand Cabin"
//     }, {
//         id: "5",
//         tour_id: 5,
//         departure_date: "2022-01-05",
//         return_date: "2022-01-18",
//         total_seats: 17,
//         booked_seats: 9,
//         vehicle_type: "Toyota Coaster"
//     }
// ];

// const addTourDepartureToDatabase = async () => {
//     await con.connect();
//     console.log("Connected to database");

//     const query = `
//         INSERT INTO tour_departures (
//             id, tour_id, departure_date, return_date,
//             total_seats, booked_seats,vehicle_type
//         ) VALUES (
//             $1, $2, $3, $4,
//             $5, $6,$7
//         )
//         ON CONFLICT (id) DO NOTHING
//     `;

//     try {
//         for (const departure of tourDeparture) {
//             const values = [
//                 departure.id,
//                 departure.tour_id,
//                 departure.departure_date,
//                 departure.return_date,
//                 departure.total_seats,
//                 departure.booked_seats,
//                 departure.vehicle_type,
//             ];

//             await con.query(query, values);
//             console.log(`Tour Departure "${departure.id}" processed`);
//         }
//         console.log("All tour departures added to database");
//     } finally {
//         await con.end();
//     }
// };

// addTourDepartureToDatabase().catch((err) => {
//     console.error("Error adding tour departures to database", err);
//     process.exitCode = 1;
// });
// await con.connect();

// try {
//     const results = await con.query(
//         "UPDATE tour_departures SET booked_seats = 5 WHERE tour_id = 1 RETURNING id, booked_seats"
//     );
//     console.log(results.rows);
// } finally {
//     await con.end();
// }
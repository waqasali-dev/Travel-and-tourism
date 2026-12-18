import React from 'react'
import './TopPlaces.css'

const PLACES_BY_REGION = {
    hunza: {
        shortName: 'Hunza',
        subtitle: 'Signature landmarks included across our Central and Upper Hunza itineraries.',
        places: [
            {
                id: 'attabad-lake',
                name: 'Attabad Lake',
                image: 'https://ychef.files.bbci.co.uk/1280x720/p0lkwzv4.jpg',
                description: '21km glacial-blue lake ideal for morning wooden boat rides through granite canyons.',
            },
            {
                id: 'altit-fort',
                name: 'Altit Fort & Royal Gardens',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7kmrUEj8bglEIgXDzM-r211IyOUhXs5Ll71eZZbRIRA&s=10',
                description: '900-year-old stone watchtower overlooking the Hunza River and Kha Basi orchard.',
            },
            {
                id: 'passu-cones',
                name: 'Passu Cones',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaHGaQg8Fra80Yhf2xLMbxG8V59WvtVHw0Nz0kOPZr_TSRB3l95f5amHj5&s=10',
                description: 'Iconic jagged cathedral peaks rising directly beside the Karakoram Highway in Gojal.',
            },
            {
                id: 'duikar',
                name: "Duikar Eagle's Nest",
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSkPqJGi-8NcOFtxaUZ1gz6Rh9mLxkEKB4OUlroAgBJCHxfmbl24j3pTrj&s=10',
                description: 'Highest village viewpoint above Karimabad for 360° sunrise and sunset over 7 peaks.',
            },
        ],
    },
    skardu: {
        shortName: 'Skardu',
        subtitle: 'Lakes, cold deserts and fort heritage around the gateway to the Karakoram.',
        places: [
            {
                id: 'shangrila-lake',
                name: 'Shangrila Resort & Lower Kachura Lake',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUevC4PdId82nWzA1K7WlLt95xZ5dCp8KZomDM7Fkk7g&s=10',
                description: 'Heart-shaped lake with the famous red-roofed resort, a classic Skardu postcard view.',
            },
            {
                id: 'katpana-desert',
                name: 'Katpana Cold Desert',
                image: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Unexpected_Snow_in_Katpana_Skardu.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
                description: 'Sweeping sand dunes at over 2,000m, ringed by snow-capped peaks near Skardu.',
            },
            {
                id: 'shigar-fort',
                name: 'Shigar Fort',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREfKGCuW6OPm9KO-MzDg24Z5S4Zq_qhhaIdAqBImbkgZWxGzLS6QZKIgc&s=10',
                description: '17th-century Balti palace restored as a heritage stay in the green Shigar Valley.',
            },
            {
                id: 'satpara-lake',
                name: 'Satpara Lake',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf0nM8ujuG9iFB18JUt6z-5XHHqxgOXnJIJLUGetTlrpQ1Sj4BOwoq44Q&s=10',
                description: 'Calm blue lake just outside town, surrounded by barren mountains and quiet shores.',
            },
        ],
    },
    swat: {
        shortName: 'Swat',
        subtitle: 'River valleys, alpine lakes and Buddhist heritage across Swat and upper Kalam.',
        places: [
            {
                id: 'mahodand-lake',
                name: 'Mahodand Lake',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXDM7lwnqQdO16PFt8bWfD0NhfcehkTmk3Op-pQG7_GHz1KitaCKfr4mQW&s=10',
                description: 'Alpine lake above Kalam, reached by a scenic jeep track through pine forests.',
            },
            {
                id: 'malam-jabba',
                name: 'Malam Jabba',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXlA4e8T6Y9SbyOFNlflSykQPeg76FiBV6RJOMb0fnR2C46Y667sjhHV8&s=10',
                description: "Hilltop resort with Pakistan's best-known ski slope, chairlift and wide valley views.",
            },
            {
                id: 'ushu-forest',
                name: 'Ushu Forest',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkmdkg9T9vrOW4ecEkHqlVvgs5Ek0Hjrvizs404k_R1bVndrpZflpi6FG-&s=10',
                description: 'Dense deodar forest along the Ushu River, popular for walks, picnics and camping.',
            },
            {
                id: 'butkara-stupa',
                name: 'Butkara Stupa',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlowMPKzPbnXbukZa7vXCsVy8bWI260eZxau80ndKji_tbHiIgriMiZjE0&s=10',
                description: "Ancient Buddhist stupa near Mingora, one of Swat's most important archaeological sites.",
            },
        ],
    },
    'fairy-meadows': {
        shortName: 'Fairy Meadows',
        subtitle: 'The trail, viewpoints and base camp that make up our Nanga Parbat itineraries.',
        places: [
            {
                id: 'nanga-parbat-view',
                name: 'Nanga Parbat Viewpoint',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiJuC9Yb8PVl3koJNQ81HJsDa988_CkN70cEVizzHQAQ&s=10',
                description: "Close-up views of the 8,126m Killer Mountain, the world's 9th highest peak.",
            },
            {
                id: 'raikot-bridge',
                name: 'Raikot Bridge & Jeep Track',
                image: 'https://www.gowithguide.pk/images/blog/raikot-bridge-indus-karakoram-highway.webp',
                description: 'Starting point of the thrilling 4x4 climb above the Indus gorge to the trailhead.',
            },
            {
                id: 'beyal-camp',
                name: 'Beyal Camp',
                image: 'https://ik.imagekit.io/traversepakistan/packages/northern-pakistan-grand-tour/cover.jpg?tr=w-3840,q-70,f-auto',
                description: 'Alpine camp above the meadows, a rewarding trek to the foot of Nanga Parbat.',
            },
            {
                id: 'reflection-lake',
                name: 'Reflection Lake',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS92tjJCyZ4CEn5DFxZfFuZrRmwCsn8cUByHDa_Od6FHVUgHG75lYHG0cQu&s=10',
                description: 'Small mountain lake that mirrors Nanga Parbat on calm mornings.',
            },
        ],
    },
    deosai: {
        shortName: 'Deosai',
        subtitle: 'Highlights of the high-altitude plateau between Skardu and Astore.',
        places: [
            {
                id: 'sheosar-lake',
                name: 'Sheosar Lake',
                image: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Sheoser_lake_deosai_national_park.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
                description: 'One of the highest lakes in the world, at around 4,100m in the heart of the plateau.',
            },
            {
                id: 'bara-pani',
                name: 'Bara Pani',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE1XjAo_E2pPoE8fQBHDHvMH1k1H5L2UfHJ0cjqCg6WVB6oQKSWqoOaNk&s=10',
                description: 'Open plains with clear streams, a favorite stop for camping and stargazing.',
            },
            {
                id: 'brown-bear-habitat',
                name: 'Himalayan Brown Bear Habitat',
                image: 'https://i.natgeofe.com/n/10544187-7223-4de4-a6b9-1562d6ea1de4/KJ_8_asset.jpg',
                description: 'Deosai National Park protects the rare Himalayan brown bear and other wildlife.',
            },
            {
                id: 'wildflower-meadows',
                name: 'Wildflower Meadows',
                image: 'https://media.istockphoto.com/id/1550114537/photo/south-downs-landscape.jpg?s=612x612&w=0&k=20&c=_cpeP8Cm3fwnFKLKlqR-O_57dUd8-1MaJaN85pnW5a8=',
                description: 'Summer carpets of wildflowers stretching across the plateau under huge open skies.',
            },
        ],
    },
    chitral: {
        shortName: 'Chitral',
        subtitle: 'Culture, polo and Hindu Kush scenery included across our Chitral itineraries.',
        places: [
            {
                id: 'kalash-valleys',
                name: 'Kalash Valleys',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFemJuPmmMyyJ4MsGUOLCdFAOFDPudMVhe8yEcSFNij-cjEUFKc6GQQxc&s=10',
                description: 'Bumburet, Rumbur and Birir, home to the Kalasha people and their unique culture and festivals.',
            },
            {
                id: 'shandur-pass',
                name: 'Shandur Polo Ground',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTImIQHt-4lWwU4UJide8wYjvLLkkkPNaF2jYLghuaCjmeFiHRQC8G16CKb&s=10',
                description: "One of the world's highest polo grounds, set on Shandur Pass at about 3,700m.",
            },
            {
                id: 'chitral-fort',
                name: 'Chitral Fort & Shahi Mosque',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwDNvOyOrGNxfV7ZlJqunnQdMZjDB7QSynHK3KAb5CKGyhKMqayoSDXfU&s=10',
                description: 'Historic royal fort and Mughal-style mosque on the banks of the Chitral River.',
            },
            {
                id: 'tirich-mir',
                name: 'Tirich Mir Viewpoint',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtD36E8S9tQSULn71LHctjGMGGvTBhHsxLQa8i-C-4AuKvN1EPe4bKrJHy&s=10',
                description: 'Views of Tirich Mir, at 7,708m the highest peak of the Hindu Kush range.',
            },
        ],
    },
}

function TopPlaces({ regionId = 'hunza' }) {
    const region = PLACES_BY_REGION[regionId]

    if (!region) return null

    return (
        <section className="places-section">
            <div className="places-header">
                <span className="places-eyebrow">SIGNATURE LANDMARKS</span>
                <h2 className="places-title">Top Places to Visit in {region.shortName}</h2>
                <p className="places-subtitle">{region.subtitle}</p>
            </div>

            <div className="places-grid" key={regionId}>
                {region.places.map((place) => (
                    <article className="place-card" key={place.id}>
                        <div className="place-media">
                            <img
                                src={place.image}
                                alt={place.name}
                                className="place-img"
                                loading="lazy"
                            />
                        </div>
                        <div className="place-body">
                            <h3 className="place-name">{place.name}</h3>
                            <p className="place-desc">{place.description}</p>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default TopPlaces
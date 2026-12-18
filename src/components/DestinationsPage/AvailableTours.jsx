import React from 'react'
import { Link } from 'react-router-dom'
import './AvailableTours.css'

const TOURS_BY_REGION = {
    hunza: {
        title: 'Hunza Valley',
        subtitle: 'Departing weekly from Islamabad or by domestic flight to Gilgit.',
        tours: [
            {
                id: 'hunza-khunjerab-explorer',
                name: 'Hunza & Khunjerab Pass Explorer',
                image: 'https://www.gowithguide.pk/images/tours/hunza-khunjerab-snow-peaks-hunza.webp',
                badge: '6 Days • Group',
                badgeTone: 'orange',
                route: 'Islamabad → Hunza → Khunjerab',
                price: '68,500',
            },
            {
                id: 'hunza-luxury-attabad',
                name: 'Hunza Luxury & Attabad Suite',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnIAROr5NmECji4VOS_51sQXpOUXhWyiONcpqXb_YhX5StU2dz4zBqe-E&s=10',
                badge: '5 Days • Honeymoon',
                badgeTone: 'orange',
                route: 'Islamabad (Fly) → Karimabad → Attabad',
                price: '94,000',
            },
            {
                id: 'grand-karakoram',
                name: 'Grand Karakoram: Hunza & Skardu',
                image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRPuXO0ea3FBl89DLML4TO6n-JkNkk5PL9jdB5X-OfAilJckQCAgvKaXg&s=10',
                badge: '9 Days • Private',
                badgeTone: 'green',
                route: 'Islamabad → Hunza → Skardu → Deosai',
                price: '118,000',
            },
        ],
    },

    skardu: {
        title: 'Skardu & Baltistan',
        subtitle: 'Gateway to K2, pristine glacial lakes, and the iconic cold deserts.',
        tours: [
            {
                id: 'skardu-classic-lakes',
                name: 'Skardu Valley & Shangrila Lakes',
                image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80',
                badge: '5 Days • Group',
                badgeTone: 'orange',
                route: 'Islamabad (Fly) → Shangrila → Upper Kachura',
                price: '72,000',
            },
            {
                id: 'baltistan-heritage-forts',
                name: 'Baltistan Royal Heritage & Cold Desert',
                image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80',
                badge: '7 Days • Private',
                badgeTone: 'green',
                route: 'Skardu → Shigar Fort → Khaplu Palace → Katpana',
                price: '105,000',
            },
            {
                id: 'k2-viewpoint-concordia',
                name: 'K2 Panoramic Expedition & Basho Valley',
                image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
                badge: '8 Days • Adventure',
                badgeTone: 'blue',
                route: 'Islamabad → Skardu → Basho → Machulo Peak',
                price: '128,000',
            },
        ],
    },

    swat: {
        title: 'Swat & Kalam Valley',
        subtitle: 'Lush alpine meadows, emerald rivers, and rich Gandharan Buddhist heritage.',
        tours: [
            {
                id: 'swat-kalam-weekend-escape',
                name: 'Swat Valley & Kalam Alpine Getaway',
                image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80',
                badge: '3 Days • Weekend',
                badgeTone: 'orange',
                route: 'Islamabad → Mingora → Fizza Ghat → Kalam',
                price: '34,500',
            },
            {
                id: 'malam-jabba-ski-resort',
                name: 'Malam Jabba Ski & Adventure Retreat',
                image: 'https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=900&q=80',
                badge: '4 Days • Family',
                badgeTone: 'green',
                route: 'Islamabad → White Palace → Malam Jabba Resort',
                price: '52,000',
            },
            {
                id: 'kalam-mahodand-kumrat',
                name: 'Kalam, Mahodand Lake & Kumrat Wilds',
                image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=900&q=80',
                badge: '5 Days • Private',
                badgeTone: 'blue',
                route: 'Islamabad → Kalam → Ushu Forest → Kumrat',
                price: '68,000',
            },
        ],
    },

    'fairy-meadows': {
        title: 'Fairy Meadows & Nanga Parbat',
        subtitle: 'Thrilling jeep trails and alpine camps at the foot of the 8,126m Killer Mountain.',
        tours: [
            {
                id: 'fairy-meadows-classic-trek',
                name: 'Fairy Meadows & Nanga Parbat Viewpoint',
                image: 'https://images.unsplash.com/photo-1434394354979-a235cd36269d?auto=format&fit=crop&w=900&q=80',
                badge: '5 Days • Trekking',
                badgeTone: 'orange',
                route: 'Islamabad → Raikot Bridge → Tattu → Fairy Meadows',
                price: '58,000',
            },
            {
                id: 'beyal-camp-base-expedition',
                name: 'Nanga Parbat Base Camp & Beyal Wilderness',
                image: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=900&q=80',
                badge: '6 Days • Adventure',
                badgeTone: 'blue',
                route: 'Raikot → Fairy Meadows → Beyal Camp → Base Camp',
                price: '74,000',
            },
            {
                id: 'fairy-meadows-hunza-combo',
                name: 'High Peaks Combo: Fairy Meadows & Hunza',
                image: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=900&q=80',
                badge: '8 Days • Private',
                badgeTone: 'green',
                route: 'Islamabad → Raikot → Fairy Meadows → Karimabad',
                price: '112,000',
            },
        ],
    },

    deosai: {
        title: 'Deosai National Park',
        subtitle: 'The Land of Giants—the world’s second-highest alpine plateau and bear sanctuary.',
        tours: [
            {
                id: 'deosai-sheosar-safari',
                name: 'Deosai Plains & Sheosar Lake Safari',
                image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
                badge: '4 Days • 4x4 Safari',
                badgeTone: 'orange',
                route: 'Skardu → Sadpara Lake → Ali Malik → Sheosar',
                price: '56,000',
            },
            {
                id: 'deosai-brown-bear-expedition',
                name: 'Himalayan Brown Bear Eco Expedition',
                image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=900&q=80',
                badge: '5 Days • Eco Tour',
                badgeTone: 'green',
                route: 'Islamabad → Skardu → Kala Pani → Bara Pani Camp',
                price: '79,000',
            },
            {
                id: 'astore-deosai-skardu-traverse',
                name: 'The Great Traverse: Astore, Rama & Deosai',
                image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80',
                badge: '7 Days • Adventure',
                badgeTone: 'blue',
                route: 'Islamabad → Astore → Rama Lake → Deosai → Skardu',
                price: '98,000',
            },
        ],
    },

    chitral: {
        title: 'Chitral & Kalash Valley',
        subtitle: 'Ancient animist cultures, deep Hindu Kush gorges, and towering Tirich Mir.',
        tours: [
            {
                id: 'kalash-cultural-odyssey',
                name: 'Enchanting Kalash Valleys & Culture',
                image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=900&q=80',
                badge: '5 Days • Cultural',
                badgeTone: 'orange',
                route: 'Islamabad → Lowari Tunnel → Ayun → Bumburet',
                price: '54,000',
            },
            {
                id: 'shandur-pass-polo-expedition',
                name: 'Roof of the World: Shandur Pass Safari',
                image: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=900&q=80',
                badge: '6 Days • Private',
                badgeTone: 'green',
                route: 'Islamabad → Chitral → Mastuj → Shandur Top',
                price: '82,500',
            },
            {
                id: 'chitral-garam-chashma-heritage',
                name: 'Chitral Fort, Shahi Mosque & Hot Springs',
                image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
                badge: '4 Days • Leisure',
                badgeTone: 'blue',
                route: 'Islamabad → Chitral Bazaar → Garam Chashma',
                price: '48,000',
            },
        ],
    },
};

function AvailableTours({ regionId = 'hunza' }) {
    const region = TOURS_BY_REGION[regionId]

    if (!region) return null

    return (
        <section className="departures-section">
            <div className="departures-header">
                <span className="departures-eyebrow">CURATED DEPARTURES</span>
                <h2 className="departures-title">Available Tours in {region.title}</h2>
                <p className="departures-subtitle">{region.subtitle}</p>
            </div>

            <div className="departures-grid" key={regionId}>
                {region.tours.map((tour) => (
                    <article className="departure-card" key={tour.id}>
                        <div className="departure-media">
                            <img
                                src={tour.image}
                                alt={tour.name}
                                className="departure-img"
                                loading="lazy"
                            />
                            <span className={`departure-badge ${tour.badgeTone}`}>{tour.badge}</span>
                        </div>

                        <div className="departure-body">
                            <h3 className="departure-name">{tour.name}</h3>
                            <span className="departure-route">{tour.route}</span>
                        </div>

                        <div className="departure-footer">
                            <span className="departure-price">PKR {tour.price}</span>
                            <Link to="/tour-details" className="departure-btn">
                                View Tour
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default AvailableTours
import React from 'react'
import './DestinationHero.css'
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff'
import ThermostatIcon from '@mui/icons-material/Thermostat'

const REGIONS = [
    {
        id: 'hunza',
        tabName: 'Hunza Valley',
        title: 'Hunza Valley',
        image: 'https://upload.wikimedia.org/wikipedia/commons/d/dc/Hunza_Valley_HDR.jpg',
        tagline: 'Gilgit-Baltistan • Elevation 2,438m',
        elevation: '2,438m',
        area: 'Gilgit',
        description: 'Ancient stone forts, apricot-blossom terraces, and glacial turquoise lakes framed by 7,000-meter Karakoram giants.',
        bestTime: 'April – October',
        duration: '5 – 7 Days',
        startPoint: 'Islamabad / Gilgit',
        weather: '12°C – 24°C Crisp',
    },
    {
        id: 'skardu',
        tabName: 'Skardu',
        title: 'Skardu Valley',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Shangrila_resort_skardu.jpg',
        tagline: 'Gilgit-Baltistan • Elevation 2,228m',
        elevation: '2,228m',
        area: 'Baltistan',
        description: 'Cold desert dunes, Shangrila Lake, and the gateway to K2 and the Deosai Plains.',
        bestTime: 'April – October',
        duration: '6 – 8 Days',
        startPoint: 'Islamabad / Skardu',
        weather: '10°C – 25°C Cool',
    },
    {
        id: 'swat',
        tabName: 'Swat',
        title: 'Swat Valley',
        image: 'https://upload.wikimedia.org/wikipedia/commons/9/96/Mahodand_l.jpg',
        tagline: 'Khyber Pakhtunkhwa • Elevation 980m',
        elevation: '980m',
        area: 'KP',
        description: 'Emerald river valleys, Buddhist ruins, and the alpine Mahodand Lake.',
        bestTime: 'April – October',
        duration: '4 – 5 Days',
        startPoint: 'Islamabad / Peshawar',
        weather: '8°C – 26°C Mild',
    },
    {
        id: 'fairy-meadows',
        tabName: 'Fairy Meadows',
        title: 'Fairy Meadows',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Nanga_Parbat_The_Killer_Mountain.jpg',
        tagline: 'Gilgit-Baltistan • Elevation 3,300m',
        elevation: '3,300m',
        area: 'Diamer',
        description: "Lush alpine meadows with a direct view of Nanga Parbat, the world's 9th highest peak.",
        bestTime: 'May – September',
        duration: '2 – 3 Days',
        startPoint: 'Islamabad / Chilas',
        weather: '5°C – 18°C Chilly',
    },
    {
        id: 'deosai',
        tabName: 'Deosai',
        title: 'Deosai Plains',
        image: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Deosai_pic_hd.jpg',
        tagline: 'Gilgit-Baltistan • Elevation 4,114m',
        elevation: '4,114m',
        area: 'Baltistan',
        description: "World's second-largest alpine plateau, home to Himalayan brown bears and wildflowers.",
        bestTime: 'June – September',
        duration: '1 – 2 Days',
        startPoint: 'Skardu',
        weather: '2°C – 15°C Cold',
    },
    {
        id: 'chitral',
        tabName: 'Chitral',
        title: 'Chitral Valley',
        image: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/Chitral_montage.jpg',
        tagline: 'Khyber Pakhtunkhwa • Elevation 1,500m',
        elevation: '1,500m',
        area: 'KP',
        description: 'Hindu Kush valley famous for Kalash culture, Shandur Polo Ground, and Tirich Mir.',
        bestTime: 'April – October',
        duration: '5 – 7 Days',
        startPoint: 'Islamabad / Peshawar',
        weather: '10°C – 28°C Dry',
    },
]

function DestinationHero({ activeId, onChange }) {
    const active = REGIONS.find((r) => r.id === activeId)

    const facts = [
        { label: 'Best Time to Visit', value: active.bestTime, icon: <CalendarMonthIcon />, accent: false },
        { label: 'Ideal Duration', value: active.duration, icon: <AccessTimeIcon />, accent: false },
        { label: 'Starting Point', value: active.startPoint, icon: <FlightTakeoffIcon />, accent: false },
        { label: 'Weather Note', value: active.weather, icon: <ThermostatIcon />, accent: true },
    ]

    return (
        <>
            <section className="dest-hero">
                {REGIONS.map((region) => (
                    <img
                        key={region.id}
                        src={region.image}
                        alt=""
                        aria-hidden="true"
                        className={`dest-hero-bg ${region.id === activeId ? 'active' : ''}`}
                    />
                ))}

                <div className="dest-hero-overlay">
                    <div className="dest-hero-info" key={active.id}>
                        <p className="dest-hero-tagline">{active.tagline}</p>
                        <h1 className="dest-hero-title">{active.title}</h1>
                        <p className="dest-hero-desc">{active.description}</p>
                    </div>

                    <div className="dest-hero-explore">
                        <div className="dest-hero-explore-top">
                            <span className="dest-hero-explore-label">EXPLORE REGIONS</span>
                            <span className="dest-hero-explore-count">
                                {REGIONS.length} Northern Valleys
                            </span>
                        </div>

                        <div className="dest-hero-regions">
                            {REGIONS.map((region) => (
                                <button
                                    key={region.id}
                                    type="button"
                                    className={`dest-hero-region ${region.id === activeId ? 'active' : ''}`}
                                    aria-pressed={region.id === activeId}
                                    onClick={() => onChange(region.id)}
                                >
                                    <img
                                        src={region.image}
                                        alt=""
                                        className="dest-hero-region-img"
                                        loading="lazy"
                                    />
                                    <span className="dest-hero-region-text">
                                        <span className="dest-hero-region-name">{region.tabName}</span>
                                        <span className="dest-hero-region-info">
                                            {region.id === activeId
                                                ? `Active • ${region.elevation}`
                                                : `${region.elevation} • ${region.area}`}
                                        </span>
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="dest-hero-facts">
                {facts.map((fact) => (
                    <div className="dest-hero-fact" key={fact.label}>
                        <div className={`dest-hero-fact-icon ${fact.accent ? 'accent' : ''}`}>
                            {fact.icon}
                        </div>
                        <div className="dest-hero-fact-text">
                            <p className="dest-hero-fact-label">{fact.label}</p>
                            <p className="dest-hero-fact-value">{fact.value}</p>
                        </div>
                    </div>
                ))}
            </section>
        </>
    )
}

export default DestinationHero
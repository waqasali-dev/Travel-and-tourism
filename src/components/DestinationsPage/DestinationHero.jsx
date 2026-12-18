import React, { useEffect, useRef, useState } from 'react'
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
        description: 'Hindu Kush valley famous for Kalash culture, Shandur Polo Ground, and Tirich Mir.',
        bestTime: 'April – October',
        duration: '5 – 7 Days',
        startPoint: 'Islamabad / Peshawar',
        weather: '10°C – 28°C Dry',
    },
]

function DestinationHero({ activeId, onChange }) {
    const heroRef = useRef(null)
    const [compact, setCompact] = useState(false)
    const active = REGIONS.find((r) => r.id === activeId)

    useEffect(() => {
        const el = heroRef.current
        if (!el) return
        const observer = new IntersectionObserver(
            ([entry]) => setCompact(!entry.isIntersecting),
            { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
        )
        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    const facts = [
        { label: 'Best Time to Visit', value: active.bestTime, icon: <CalendarMonthIcon /> },
        { label: 'Ideal Duration', value: active.duration, icon: <AccessTimeIcon /> },
        { label: 'Starting Point', value: active.startPoint, icon: <FlightTakeoffIcon /> },
        { label: 'Weather Note', value: active.weather, icon: <ThermostatIcon />, accent: true },
    ]

    return (
        <>
            <div className="region-bar">
                <div
                    className={`dest-Hero-loc-selector ${compact ? 'compact' : ''}`}
                    role="group"
                    aria-label="Select region"
                >
                    <span className="dest-loc-label">REGIONS:</span>
                    {REGIONS.map((region) => (
                        <button
                            key={region.id}
                            type="button"
                            className={`dest-loc-name ${region.id === activeId ? 'active' : ''}`}
                            aria-pressed={region.id === activeId}
                            onClick={() => onChange(region.id)}
                        >
                            {region.tabName}
                        </button>
                    ))}
                </div>
            </div>

            <section>
                <div className="hero-container" ref={heroRef}>
                    {REGIONS.map((region) => (
                        <img
                            key={region.id}
                            src={region.image}
                            alt=""
                            aria-hidden="true"
                            className={`hero-bg ${region.id === activeId ? 'active' : ''}`}
                        />
                    ))}

                    <div className="hero-info-container">
                        <div className="hero-info" key={active.id}>
                            <p className="info">{active.tagline}</p>
                            <h1 className="info-head">{active.title}</h1>
                            <p className="info-guide">{active.description}</p>
                        </div>
                    </div>
                </div>

                <div className="region-facts">
                    {facts.map((fact) => (
                        <div className="fact" key={fact.label}>
                            <div className={`fact-icon ${fact.accent ? 'accent' : ''}`}>{fact.icon}</div>
                            <div className="fact-text">
                                <p className="fact-label">{fact.label}</p>
                                <p className="fact-value">{fact.value}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}

export default DestinationHero
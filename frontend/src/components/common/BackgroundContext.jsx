import React, { createContext, useContext, useState, useEffect } from "react";

const BackgroundContext = createContext();

export const BACKGROUND_THEMES = [
    { id: "birds", name: "Birds Flock", effect: "BIRDS", config: { backgroundColor: 0x0c0a15, color1: 0xff0055, color2: 0x00d1ff, birdSize: 1.5, wingSpan: 30.00, speedLimit: 5.00 } },
    { id: "dots", name: "Floating Dots", effect: "DOTS", config: { backgroundColor: 0x050510, color: 0x007aff, color2: 0x202020, size: 4.00, spacing: 35.00 } },
    { id: "globe", name: "3D Globe", effect: "GLOBE", config: { backgroundColor: 0x0a0a0a, color: 0x3f51b5, color2: 0xf50057, size: 1.10 } },
    { id: "waves", name: "Ocean Waves", effect: "WAVES", config: { backgroundColor: 0x000510, color: 0x0033aa, waveHeight: 20, waveSpeed: 1, zoom: 0.9 } },
    { id: "net", name: "Neural Net", effect: "NET", config: { backgroundColor: 0x05001a, color: 0xff3f81, points: 12.00, maxDistance: 25.00, spacing: 18.00 } },
    { id: "cells", name: "Micro Cells", effect: "CELLS", config: { backgroundColor: 0x001100, color1: 0x10b981, color2: 0x047857, size: 1.50, speed: 2.00 } },
    { id: "cyber_waves", name: "Cyberpunk Waves", effect: "WAVES", config: { backgroundColor: 0x0b001a, color: 0xff007f, shininess: 50, waveHeight: 25, waveSpeed: 1.2, zoom: 0.8 } },
    { id: "neon_net", name: "Matrix Grid", effect: "NET", config: { backgroundColor: 0x000a00, color: 0x00ff00, points: 15.00, maxDistance: 22.00, spacing: 16.00 } },
    { id: "crimson_globe", name: "Crimson Orb", effect: "GLOBE", config: { backgroundColor: 0x1a0000, color: 0xff0000, color2: 0xff5555, size: 1.20 } },
    { id: "golden_dots", name: "Golden Dust", effect: "DOTS", config: { backgroundColor: 0x1a1500, color: 0xffaa00, color2: 0xffffff, size: 3.50, spacing: 25.00 } },
];

export function BackgroundProvider({ children }) {
    const [currentTheme, setCurrentTheme] = useState(() => {
        return localStorage.getItem("site_bg_theme") || "net";
    });

    useEffect(() => {
        localStorage.setItem("site_bg_theme", currentTheme);
    }, [currentTheme]);

    const themeData = BACKGROUND_THEMES.find((t) => t.id === currentTheme) || BACKGROUND_THEMES[4]; // Default to NET if not found

    return (
        <BackgroundContext.Provider value={{ currentTheme, setCurrentTheme, themeData, BACKGROUND_THEMES }}>
            {children}
        </BackgroundContext.Provider>
    );
}

export function useBackground() {
    return useContext(BackgroundContext);
}

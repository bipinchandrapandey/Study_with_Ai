import React, { useEffect, useRef } from "react";
import { useBackground } from "./BackgroundContext";

export default function AnimatedBackground({ children, className = "" }) {
    const context = useBackground();
    const myRef = useRef(null);
    
    // Default to NET if context is missing
    const themeData = context?.themeData || { effect: "NET" };

    useEffect(() => {
        let vantaEffect;
        
        const initVanta = () => {
            if (window.VANTA && window.VANTA[themeData.effect] && myRef.current) {
                try {
                    vantaEffect = window.VANTA[themeData.effect]({
                        el: myRef.current,
                        mouseControls: true,
                        touchControls: true,
                        gyroControls: false,
                        minHeight: 200.00,
                        minWidth: 200.00,
                        scale: 1.00,
                        scaleMobile: 1.00,
                        ...(themeData.config || {})
                    });
                } catch (e) {
                    console.error("[Vanta.js] Error initializing effect:", themeData.effect, e);
                }
            } else {
                // If Vanta isn't loaded yet from CDN, queue it
                setTimeout(initVanta, 100);
            }
        };

        initVanta();

        return () => {
            if (vantaEffect) {
                vantaEffect.destroy();
            }
        };
    }, [themeData.effect]);

    return (
        <div ref={myRef} className={`min-h-screen relative overflow-hidden flex flex-col ${className}`}>
            {/* Vanta injects a canvas into the root div. Content Container ensures children stay above canvas */}
            <div className="relative z-10 flex flex-col flex-grow">
                {children}
            </div>
            
            {/* Global Animation styles injected if not present in tailwind config */}
            <style jsx="true">{`
                @keyframes float {
                    0% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(10deg); }
                    100% { transform: translateY(0px) rotate(0deg); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                .animate-float-delayed {
                    animation: float 6s ease-in-out 2s infinite;
                }
                .animate-float-slow {
                    animation: float 8s ease-in-out 1s infinite;
                }
            `}</style>
        </div>
    );
}

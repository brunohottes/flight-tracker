"use client";

import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import { useEffect, useState } from "react";

export const AnimatedBackground = () => {
    // Use state to handle hydration mismatch (random values on server vs client)
    const [planes, setPlanes] = useState<any[]>([]);

    useEffect(() => {
        // Generate random planes only on client side
        const newPlanes = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            initialY: Math.random() * 100, // percentage
            duration: 20 + Math.random() * 30, // 20-50s duration (slower looks more premium)
            delay: Math.random() * 20,
            scale: 0.3 + Math.random() * 0.7, // 0.3 - 1.0 scale
            opacity: 0.15 + Math.random() * 0.25, // 0.15 - 0.4 opacity
        }));
        setPlanes(newPlanes);
    }, []);

    return (
        <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-background to-background">
            {planes.map((plane) => (
                <motion.div
                    key={plane.id}
                    className="absolute text-indigo-400/30"
                    initial={{
                        x: "-20vw",
                        y: `${plane.initialY}vh`,
                        opacity: 0,
                        scale: plane.scale,
                    }}
                    animate={{
                        x: "120vw",
                        opacity: [0, plane.opacity, plane.opacity, 0],
                    }}
                    transition={{
                        duration: plane.duration,
                        repeat: Infinity,
                        delay: plane.delay,
                        ease: "linear",
                    }}
                    style={{
                        top: 0, // Positioning handled by initial y
                    }}
                >
                    {/* Rotate 90deg because Lucide Plane icon points up by default */}
                    <Plane className="w-8 h-8 rotate-90" />
                </motion.div>
            ))}
        </div>
    );
};

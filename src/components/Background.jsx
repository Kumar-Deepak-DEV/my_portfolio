import React, { useEffect, useState } from 'react';
import './Background.css';

const Background = () => {
    const [dots, setDots] = useState([]);

    useEffect(() => {
        const generateDots = () => {
            const numDots = 150; // Number of dots
            const newDots = [];
            for (let i = 0; i < numDots; i++) {
                newDots.push({
                    id: i,
                    left: Math.random() * 100, // Random horizontal position
                    top: Math.random() * 100,  // Random vertical position
                    size: Math.random() * 3 + 1, // Random size
                    opacity: Math.random() * 0.7 + 0.1, // Random opacity
                });
            }
            setDots(newDots);
        };

        generateDots();
    }, []);

    return (
        <div className="dotted-background">
            {dots.map((dot) => (
                <div
                    key={dot.id}
                    className="dot"
                    style={{
                        left: `${dot.left}%`,
                        top: `${dot.top}%`,
                        width: `${dot.size}px`,
                        height: `${dot.size}px`,
                        opacity: dot.opacity,
                    }}
                />
            ))}
        </div>
    );
};

export default Background;

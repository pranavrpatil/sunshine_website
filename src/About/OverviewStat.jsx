import React, { useState, useEffect, useRef } from "react";

export function OverviewStat({ className, stats }) {
    return (
        <section className={`w-full ${className}`}>

            <div className="max-w-5xl mx-auto p-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {stats.map((stat, index) => (
                        <StatCard key={index} stat={stat} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function StatCard({ stat }) {
    const [count, setCount] = useState(0);
    const [isInView, setIsInView] = useState(false);
    const statCardRef = useRef(null);

    useEffect(() => {

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {

                        setCount(0);
                        setIsInView(true);
                    } else {
                        setIsInView(false);
                    }
                });
            },
            {
                threshold: 0.8,
            }
        );

        if (statCardRef.current) {
            observer.observe(statCardRef.current);
        }

        return () => {
            if (statCardRef.current) {
                observer.unobserve(statCardRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const end = stat.value;
        const duration = 2000;
        const increment = end / (duration / 50);

        const interval = setInterval(() => {
            start += increment;
            if (start >= end) {
                start = end;
                clearInterval(interval);
            }
            setCount(Math.floor(start));
        }, 50);

        return () => clearInterval(interval);

    }, [isInView, stat.value]);

    return (
        <div
            ref={statCardRef}
            className="bg-[#4f4f4f] p-8 rounded-lg text-center shadow-lg hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:scale-105"
            aria-label={stat.label}
        >
            <div className="text-2xl font-bold text-[#ffbd20] leading-tight">
                {typeof (stat.value) == 'number' ? count : stat.value}
                {console.log(typeof stat.value)}
                {stat.sign ? stat.sign : ""}
            </div>
            <p className="mt-3 text-sm font-semibold text-[#d1d1d1]">
                {stat.label}
            </p>
        </div>
    );
}

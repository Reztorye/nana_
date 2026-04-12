import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const TimeCounter = ({ startDate }) => {
    // Função para calcular o tempo decorrido
    const calculateTimeLeft = () => {
        const now = new Date();
        const diff = now - startDate;

        if (diff <= 0) return { years: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };

        const secondsTotal = Math.floor(diff / 1000);
        const minutesTotal = Math.floor(secondsTotal / 60);
        const hoursTotal = Math.floor(minutesTotal / 60);
        const daysTotal = Math.floor(hoursTotal / 24);
        
        // Usamos 365.25 para considerar anos bissextos na média
        const years = Math.floor(daysTotal / 365.25);
        const days = Math.floor(daysTotal % 365.25);
        const hours = hoursTotal % 24;
        const minutes = minutesTotal % 60;
        const seconds = secondsTotal % 60;

        return { years, days, hours, minutes, seconds };
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, [startDate]);

    const TimeUnit = ({ value, label }) => (
        <div className="time-counter-card">
            <span className="time-counter-value">{value}</span>
            <span className="time-counter-unit">{label}</span>
        </div>
    );

    return (
        <motion.div 
            className="time-counter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            <div className="time-counter-label">juntos há</div>
            
            <div className="time-counter-grid">
                <TimeUnit value={timeLeft.years} label="anos" />
                <TimeUnit value={timeLeft.days} label="dias" />
                <TimeUnit value={timeLeft.hours} label="h" />
                <TimeUnit value={timeLeft.minutes} label="min" />
            </div>

            <div className="time-counter-seconds">
                e <span className="seconds-highlight">{timeLeft.seconds}</span> segundos
            </div>
        </motion.div>
    );
};

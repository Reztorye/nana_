import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

export const TimeCounter = ({ startDate }) => {
    const { t } = useTranslation();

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
            <div className="time-counter-label">{t('nanaPage.timeCounter.title')}</div>
            
            <div className="time-counter-grid">
                <TimeUnit value={timeLeft.years} label={t('nanaPage.timeCounter.years')} />
                <TimeUnit value={timeLeft.days} label={t('nanaPage.timeCounter.days')} />
                <TimeUnit value={timeLeft.hours} label={t('nanaPage.timeCounter.hours')} />
                <TimeUnit value={timeLeft.minutes} label={t('nanaPage.timeCounter.minutes')} />
            </div>

            <div className="time-counter-seconds">
                {t('nanaPage.timeCounter.and')} <span className="seconds-highlight">{timeLeft.seconds}</span> {t('nanaPage.timeCounter.seconds')}
            </div>
        </motion.div>
    );
};

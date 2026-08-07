import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const STAR_LAYOUT = Array.from({ length: 28 }, (_, i) => ({
    left: ((i * 47 + 13) % 97) + 1,
    top: ((i * 31 + 7) % 90) + 4,
    size: 1 + (i % 3),
    delay: (i * 0.37) % 4,
    duration: 2.2 + (i % 5) * 0.4,
}));

/**
 * Cosmic "distance to forever" joke UI.
 * No real relationship data — only abstract nonsense metrics + ∞ snap.
 */
export const UniverseMeter = ({ onInfinityTap }) => {
    const { t } = useTranslation();
    const [slider, setSlider] = useState(100);
    const [display, setDisplay] = useState('∞');
    const snapTimer = useRef(null);
    const tapCount = useRef(0);
    const tapReset = useRef(null);

    const snapToInfinity = useCallback(() => {
        if (snapTimer.current) clearTimeout(snapTimer.current);
        snapTimer.current = setTimeout(() => {
            setSlider(100);
            setDisplay('∞');
        }, 420);
    }, []);

    useEffect(() => () => {
        if (snapTimer.current) clearTimeout(snapTimer.current);
        if (tapReset.current) clearTimeout(tapReset.current);
    }, []);

    const handleSlider = (e) => {
        const v = Number(e.target.value);
        setSlider(v);
        if (v >= 99) {
            setDisplay('∞');
        } else {
            // Fake light-year readout — pure flavor text
            const fake = Math.round((v / 100) * 9_223_372);
            setDisplay(fake.toLocaleString());
        }
        snapToInfinity();
    };

    const handleInfinityTap = () => {
        tapCount.current += 1;
        if (tapReset.current) clearTimeout(tapReset.current);
        tapReset.current = setTimeout(() => {
            tapCount.current = 0;
        }, 1400);

        // Mobile-friendly secret unlock: tap the ∞ readout 7 times
        if (tapCount.current >= 7) {
            tapCount.current = 0;
            onInfinityTap?.();
        }
    };

    const metrics = t('nanaPage.universe.metrics', { returnObjects: true });
    const metricList = Array.isArray(metrics) ? metrics : [];

    return (
        <motion.section
            className="universe-meter"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            aria-label={t('nanaPage.universe.title')}
        >
            <div className="universe-stars" aria-hidden="true">
                {STAR_LAYOUT.map((s, i) => (
                    <span
                        key={i}
                        className="universe-star"
                        style={{
                            left: `${s.left}%`,
                            top: `${s.top}%`,
                            width: s.size,
                            height: s.size,
                            animationDelay: `${s.delay}s`,
                            animationDuration: `${s.duration}s`,
                        }}
                    />
                ))}
            </div>

            <p className="universe-label">{t('nanaPage.universe.title')}</p>
            <p className="universe-sub">{t('nanaPage.universe.subtitle')}</p>

            <button
                type="button"
                className="universe-readout"
                onClick={handleInfinityTap}
                title={t('nanaPage.universe.tapHint')}
            >
                <span className="universe-readout-value">{display}</span>
                <span className="universe-readout-unit">{t('nanaPage.universe.unit')}</span>
            </button>

            <div className="universe-slider-wrap">
                <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={slider}
                    onChange={handleSlider}
                    className="universe-slider"
                    aria-label={t('nanaPage.universe.sliderAria')}
                />
                <div className="universe-slider-ends" aria-hidden="true">
                    <span>{t('nanaPage.universe.endLeft')}</span>
                    <span>{t('nanaPage.universe.endRight')}</span>
                </div>
            </div>

            <ul className="universe-metrics">
                {metricList.map((m, i) => (
                    <li key={i} className="universe-metric">
                        <span className="universe-metric-value">{m.value}</span>
                        <span className="universe-metric-label">{m.label}</span>
                    </li>
                ))}
            </ul>
        </motion.section>
    );
};

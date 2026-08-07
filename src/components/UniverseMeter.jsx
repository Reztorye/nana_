import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

/**
 * Soft "forever" note next to the time counter.
 * Clean, human, minimal — no fake cosmic stats.
 * Tap ∞ seven times still opens the secret vault (mobile).
 */
export const UniverseMeter = ({ onInfinityTap }) => {
    const { t } = useTranslation();
    const tapCount = useRef(0);
    const tapReset = useRef(null);

    useEffect(
        () => () => {
            if (tapReset.current) clearTimeout(tapReset.current);
        },
        []
    );

    const handleInfinityTap = () => {
        tapCount.current += 1;
        if (tapReset.current) clearTimeout(tapReset.current);
        tapReset.current = setTimeout(() => {
            tapCount.current = 0;
        }, 1400);

        if (tapCount.current >= 7) {
            tapCount.current = 0;
            onInfinityTap?.();
        }
    };

    return (
        <motion.section
            className="forever-card"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            aria-label={t('nanaPage.universe.title')}
        >
            <p className="forever-kicker">{t('nanaPage.universe.kicker')}</p>

            <button
                type="button"
                className="forever-infinity"
                onClick={handleInfinityTap}
                aria-label={t('nanaPage.universe.title')}
                title={t('nanaPage.universe.tapHint')}
            >
                ∞
            </button>

            <h3 className="forever-title">{t('nanaPage.universe.title')}</h3>
            <p className="forever-line">{t('nanaPage.universe.line')}</p>

            <div className="forever-bar" aria-hidden="true">
                <motion.span
                    className="forever-bar-glow"
                    animate={{ x: ['-30%', '130%'] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                />
            </div>

            <p className="forever-note">{t('nanaPage.universe.note')}</p>
        </motion.section>
    );
};

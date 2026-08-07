import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

/**
 * Private hug-tech room.
 * Modern sheet UI — techniques she already masters.
 * No personal data, no fake hacker terminal.
 */
export const SecretRoom = ({ onClose }) => {
    const { t } = useTranslation();

    const techniques = t('secret.techniques', { returnObjects: true });
    const list = Array.isArray(techniques) ? techniques : [];

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') onClose?.();
        };
        window.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [onClose]);

    return (
        <motion.div
            className="secret-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="secret-title"
            onClick={onClose}
        >
            <motion.div
                className="secret-sheet"
                initial={{ opacity: 0, y: 48, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 28, scale: 0.99 }}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="secret-sheet-handle" aria-hidden="true" />

                <button
                    type="button"
                    className="secret-close"
                    onClick={onClose}
                    aria-label={t('secret.close')}
                >
                    <X size={16} strokeWidth={2.25} />
                </button>

                <header className="secret-hero">
                    <div className="secret-pulse" aria-hidden="true">
                        <span className="secret-pulse-ring" />
                        <span className="secret-pulse-core">♡</span>
                    </div>
                    <p className="secret-kicker">{t('secret.kicker')}</p>
                    <h2 id="secret-title" className="secret-title">
                        {t('secret.title')}
                    </h2>
                    <p className="secret-subtitle">{t('secret.subtitle')}</p>
                </header>

                <div className="secret-mastery">
                    <div className="secret-mastery-top">
                        <span>{t('secret.masteryLabel')}</span>
                        <span className="secret-mastery-value">{t('secret.masteryValue')}</span>
                    </div>
                    <div className="secret-mastery-track" aria-hidden="true">
                        <motion.div
                            className="secret-mastery-fill"
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        />
                    </div>
                </div>

                <p className="secret-section-label">{t('secret.sectionLabel')}</p>

                <ul className="secret-grid">
                    {list.map((item, i) => (
                        <motion.li
                            key={item.id || i}
                            className="secret-tech"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.18 + i * 0.07, duration: 0.4 }}
                        >
                            <div className="secret-tech-top">
                                <span className="secret-tech-num">{item.num}</span>
                                <span className="secret-tech-status">{t('secret.unlocked')}</span>
                            </div>
                            <p className="secret-tech-name">{item.name}</p>
                            <p className="secret-tech-desc">{item.desc}</p>
                        </motion.li>
                    ))}
                </ul>

                <p className="secret-note">{t('secret.note')}</p>
            </motion.div>
        </motion.div>
    );
};

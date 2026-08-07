import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

/**
 * Joke vault unlocked via secret code.
 * Intentionally abstract — no photos, dates, names, or real personal lore.
 */
export const SecretRoom = ({ onClose }) => {
    const { t } = useTranslation();

    const badges = t('secret.badges', { returnObjects: true });
    const logs = t('secret.logs', { returnObjects: true });
    const badgeList = Array.isArray(badges) ? badges : [];
    const logList = Array.isArray(logs) ? logs : [];

    return (
        <motion.div
            className="secret-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label={t('secret.title')}
        >
            <motion.div
                className="secret-panel"
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            >
                <button
                    type="button"
                    className="secret-close"
                    onClick={onClose}
                    aria-label={t('secret.close')}
                >
                    <X size={18} />
                </button>

                <div className="secret-header">
                    <p className="secret-clearance">{t('secret.clearance')}</p>
                    <h2 className="secret-title">{t('secret.title')}</h2>
                    <p className="secret-subtitle">{t('secret.subtitle')}</p>
                </div>

                <div className="secret-badges">
                    {badgeList.map((badge, i) => (
                        <motion.div
                            key={badge.id || i}
                            className="secret-badge"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.12 + i * 0.08 }}
                        >
                            <span className="secret-badge-icon" aria-hidden="true">
                                {badge.icon}
                            </span>
                            <div>
                                <p className="secret-badge-name">{badge.name}</p>
                                <p className="secret-badge-desc">{badge.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="secret-terminal" aria-hidden="true">
                    <div className="secret-terminal-bar">
                        <span />
                        <span />
                        <span />
                    </div>
                    <pre className="secret-terminal-body">
                        {logList.map((line, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.45 + i * 0.12 }}
                            >
                                <span className="secret-terminal-prompt">›</span> {line}
                            </motion.div>
                        ))}
                    </pre>
                </div>

                <p className="secret-footer">{t('secret.footer')}</p>
            </motion.div>
        </motion.div>
    );
};

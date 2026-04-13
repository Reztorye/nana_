import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Crown, Search, Sword, Compass, Zap, Music,
    UtensilsCrossed, Heart, Gamepad2, Ghost, Star, Trophy
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ACHIEVEMENTS = [
    { id: 'dti_queen',      Icon: Crown,           preUnlocked: true  },
    { id: 'investigator',   Icon: Search,          preUnlocked: true  },
    { id: 'elden_ring_pro', Icon: Sword,           preUnlocked: true  },
    { id: 'zoro_mode',      Icon: Compass,         preUnlocked: true  },
    { id: 'jojo_fag',       Icon: Zap,             preUnlocked: true  },
    { id: 'paramore_core',  Icon: Music,           preUnlocked: true  },
    { id: 'parmigiana',     Icon: UtensilsCrossed, preUnlocked: true  },
    { id: 'hug_tech',       Icon: Heart,           preUnlocked: true  },
    { id: 'it_takes_two',   Icon: Gamepad2,        preUnlocked: true  },
    { id: 'dbd_survivor',   Icon: Ghost,           preUnlocked: false },
    { id: 'peak_girl',      Icon: Star,            preUnlocked: false },
];

const PRE_UNLOCKED_IDS = new Set(
    ACHIEVEMENTS.filter(a => a.preUnlocked).map(a => a.id)
);

export const Achievements = ({ secretClickCount }) => {
    const { t } = useTranslation();
    const [unlocked, setUnlocked] = useState(new Set(PRE_UNLOCKED_IDS));
    const [toastQueue, setToastQueue] = useState([]);
    const [activeToast, setActiveToast] = useState(null);
    const sectionRef = useRef(null);
    const hasScrollUnlocked = useRef(false);
    const hasPeakUnlocked = useRef(false);

    const unlockAchievement = useCallback((id) => {
        setUnlocked(prev => {
            if (prev.has(id)) return prev;
            const next = new Set(prev);
            next.add(id);
            return next;
        });
        setToastQueue(prev => {
            // avoid duplicate in queue
            if (prev.includes(id)) return prev;
            return [...prev, id];
        });
    }, []);

    // Drain toast queue one at a time
    useEffect(() => {
        if (activeToast === null && toastQueue.length > 0) {
            const [next, ...rest] = toastQueue;
            setToastQueue(rest);
            setActiveToast(next);
        }
    }, [activeToast, toastQueue]);

    // Auto-dismiss toast after 3s
    useEffect(() => {
        if (!activeToast) return;
        const timer = setTimeout(() => setActiveToast(null), 3000);
        return () => clearTimeout(timer);
    }, [activeToast]);

    // Scroll-unlock: dbd_survivor when section enters viewport
    useEffect(() => {
        const el = sectionRef.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasScrollUnlocked.current) {
                    hasScrollUnlocked.current = true;
                    setTimeout(() => unlockAchievement('dbd_survivor'), 800);
                }
            },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [unlockAchievement]);

    // Secret unlock: peak_girl after 3 clicks on TimeCounter
    useEffect(() => {
        if (secretClickCount >= 3 && !hasPeakUnlocked.current) {
            hasPeakUnlocked.current = true;
            unlockAchievement('peak_girl');
        }
    }, [secretClickCount, unlockAchievement]);

    const toastAchievement = ACHIEVEMENTS.find(a => a.id === activeToast);

    return (
        <>
            <div ref={sectionRef} className="achievements-wrapper">
                <div className="achievement-section-title">
                    <Trophy size={16} />
                    {t('nanaPage.achievements.sectionTitle')}
                </div>

                <div className="achievements-list">
                    {ACHIEVEMENTS.map((ach, index) => {
                        const isUnlocked = unlocked.has(ach.id);
                        const { Icon } = ach;
                        return (
                            <motion.div
                                key={ach.id}
                                className={`achievement-card ${isUnlocked ? 'unlocked' : 'locked'}`}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: isUnlocked ? 1 : 0.4, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: index * 0.07 }}
                                animate={isUnlocked ? { scale: [1, 1.04, 1], opacity: 1 } : {}}
                            >
                                <div className={`achievement-icon-wrap ${isUnlocked ? 'unlocked' : ''}`}>
                                    <Icon
                                        size={20}
                                        color={isUnlocked ? '#CE8790' : 'rgba(255,255,255,0.3)'}
                                    />
                                </div>
                                <div className="achievement-info">
                                    <span className="achievement-name">
                                        {isUnlocked
                                            ? t(`nanaPage.achievements.items.${ach.id}.name`)
                                            : '???'}
                                    </span>
                                    <span className="achievement-desc">
                                        {isUnlocked
                                            ? t(`nanaPage.achievements.items.${ach.id}.desc`)
                                            : '— — —'}
                                    </span>
                                </div>
                                <span className={`achievement-status ${isUnlocked ? 'unlocked' : 'locked'}`}>
                                    {isUnlocked
                                        ? t('nanaPage.achievements.unlocked')
                                        : t('nanaPage.achievements.locked')}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Steam-style toast — fixed to viewport */}
            <AnimatePresence>
                {activeToast && toastAchievement && (() => {
                    const { Icon } = toastAchievement;
                    return (
                        <motion.div
                            key={activeToast}
                            className="achievement-toast"
                            initial={{ x: 140, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 140, opacity: 0 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                        >
                            <div className="achievement-toast-icon">
                                <Icon size={20} color="#CE8790" />
                            </div>
                            <div className="achievement-toast-body">
                                <span className="achievement-toast-label">
                                    {t('nanaPage.achievements.achievementUnlocked')}
                                </span>
                                <span className="achievement-toast-name">
                                    {t(`nanaPage.achievements.items.${activeToast}.name`)}
                                </span>
                                <span className="achievement-toast-desc">
                                    {t(`nanaPage.achievements.items.${activeToast}.desc`)}
                                </span>
                            </div>
                        </motion.div>
                    );
                })()}
            </AnimatePresence>
        </>
    );
};

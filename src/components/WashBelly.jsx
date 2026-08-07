import React, { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const WASH_TARGET = 100;
const WASH_PER_MOVE = 1.35;
const SPARKLE_CAP = 14;

/**
 * Drag/swipe over the belly zone to fill the meter.
 * Pure gameplay — no personal data.
 */
export const WashBelly = ({ onComplete }) => {
    const { t } = useTranslation();
    const [progress, setProgress] = useState(0);
    const [done, setDone] = useState(false);
    const [active, setActive] = useState(false);
    const [sparkles, setSparkles] = useState([]);
    const washingRef = useRef(false);
    const lastPointRef = useRef(null);
    const sparkleIdRef = useRef(0);
    const completedRef = useRef(false);

    const addSparkle = useCallback((x, y, rect) => {
        const id = ++sparkleIdRef.current;
        const left = ((x - rect.left) / rect.width) * 100;
        const top = ((y - rect.top) / rect.height) * 100;
        setSparkles((prev) => {
            const next = [...prev, { id, left, top }];
            return next.length > SPARKLE_CAP ? next.slice(-SPARKLE_CAP) : next;
        });
        setTimeout(() => {
            setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 600);
    }, []);

    const applyWash = useCallback(
        (clientX, clientY, target) => {
            if (completedRef.current || !washingRef.current) return;

            const rect = target.getBoundingClientRect();
            const last = lastPointRef.current;
            lastPointRef.current = { x: clientX, y: clientY };

            if (!last) {
                addSparkle(clientX, clientY, rect);
                return;
            }

            const dx = clientX - last.x;
            const dy = clientY - last.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 4) return;

            addSparkle(clientX, clientY, rect);

            setProgress((prev) => {
                const next = Math.min(WASH_TARGET, prev + Math.min(dist * 0.08, WASH_PER_MOVE));
                if (next >= WASH_TARGET && !completedRef.current) {
                    completedRef.current = true;
                    setDone(true);
                    setTimeout(() => onComplete?.(), 700);
                }
                return next;
            });
        },
        [addSparkle, onComplete]
    );

    const startWash = (e) => {
        if (completedRef.current) return;
        washingRef.current = true;
        setActive(true);
        const point = e.touches?.[0] || e;
        lastPointRef.current = { x: point.clientX, y: point.clientY };
    };

    const moveWash = (e) => {
        if (!washingRef.current || completedRef.current) return;
        const point = e.touches?.[0] || e;
        if (e.touches) e.preventDefault();
        applyWash(point.clientX, point.clientY, e.currentTarget);
    };

    const endWash = () => {
        washingRef.current = false;
        setActive(false);
        lastPointRef.current = null;
    };

    const pct = Math.round(progress);

    return (
        <div className="wash-belly">
            <p className="wash-belly-hint">
                {done ? t('intro.wash.done') : t('intro.wash.hint')}
            </p>

            <div
                className={`wash-belly-zone ${done ? 'wash-belly-zone--done' : ''} ${active ? 'wash-belly-zone--active' : ''}`}
                role="application"
                aria-label={t('intro.wash.aria')}
                onMouseDown={startWash}
                onMouseMove={moveWash}
                onMouseUp={endWash}
                onMouseLeave={endWash}
                onTouchStart={startWash}
                onTouchMove={moveWash}
                onTouchEnd={endWash}
                onTouchCancel={endWash}
            >
                <div className="wash-belly-orb" aria-hidden="true">
                    <span className="wash-belly-orb-core" />
                    <span className="wash-belly-orb-ring" />
                </div>

                <AnimatePresence>
                    {sparkles.map((s) => (
                        <motion.span
                            key={s.id}
                            className="wash-sparkle"
                            style={{ left: `${s.left}%`, top: `${s.top}%` }}
                            initial={{ opacity: 1, scale: 0.4 }}
                            animate={{ opacity: 0, scale: 1.6, y: -18 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.55 }}
                            aria-hidden="true"
                        />
                    ))}
                </AnimatePresence>

                {done && (
                    <motion.div
                        className="wash-belly-check"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 16 }}
                    >
                        ✓
                    </motion.div>
                )}
            </div>

            <div className="wash-progress" aria-hidden="true">
                <div className="wash-progress-track">
                    <motion.div
                        className="wash-progress-fill"
                        animate={{ width: `${pct}%` }}
                        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                    />
                </div>
                <span className="wash-progress-label">{pct}%</span>
            </div>
        </div>
    );
};

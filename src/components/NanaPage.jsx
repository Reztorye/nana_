import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { Trans, useTranslation } from 'react-i18next';
import { Navbar } from './Navbar';
import paramoreAudio from '../sound/Paramore - (One Of Those) Crazy Girls [Official Audio] (320).mp3';
import { TimeCounter } from './TimeCounter';
import { UniverseMeter } from './UniverseMeter';
import { SecretRoom } from './SecretRoom';
import { useSecretCode } from '../hooks/useSecretCode';

// ── Launcher physics constants ──────────────────────────────────────────────
const FRAME_RATE = 60;
const TRACK_LENGTH = 160;
const MAX_T = 1;
const MAX_ANGLE = Math.PI / 4;
const O_LAUNCHER = -MAX_ANGLE / (1.0 * FRAME_RATE);
const V_0 = TRACK_LENGTH / Math.cos(MAX_ANGLE) / (MAX_T * FRAME_RATE);
const MAX_H = 28 * Math.sin(MAX_ANGLE);
const GRAVITY =
    (MAX_H + V_0 * Math.sin(MAX_ANGLE) * (MAX_T * FRAME_RATE)) * 2 /
    ((MAX_T * FRAME_RATE) ** 2);

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 1.2,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20, filter: 'blur(6px)' },
    visible: {
        opacity: 1,
        x: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

// Stable particle layout (avoids re-randomizing on every volume update)
const PARTICLE_LAYOUT = Array.from({ length: 12 }, (_, i) => ({
    left: ((i * 37 + 11) % 100),
    delay: (i * 0.47) % 6,
    duration: 8 + (i % 5) * 1.6,
}));

export const NanaPage = () => {
    const { t } = useTranslation();
    const [volume, setVolume] = useState(0.4);
    const volumeRef = useRef(0.4);
    const audioRef = useRef(null);
    const [needsUnlock, setNeedsUnlock] = useState(false);
    const [secretOpen, setSecretOpen] = useState(false);

    const openSecret = useCallback(() => setSecretOpen(true), []);
    useSecretCode(openSecret, !secretOpen);

    // ── Launcher easter-egg state ───────────────────────────────────────────
    const [isPowering, setIsPowering] = useState(false);
    const [bulletVisible, setBulletVisible] = useState(false);
    const [bulletFading, setBulletFading] = useState(false);
    const [bulletPos, setBulletPos] = useState({ x: 0, y: 0 });
    const [iconAngle, setIconAngle] = useState(0);

    const angleRef = useRef(0);
    const powerTimerRef = useRef(null);
    const bulletTimerRef = useRef(null);
    const holdTimerRef = useRef(null);
    const fadeTimerRef = useRef(null);
    const wasLauncherRef = useRef(false);
    const prevVolumeRef = useRef(0.4);
    const touchActiveRef = useRef(false);

    // Audio setup on mount
    useEffect(() => {
        window.scrollTo(0, 0);

        audioRef.current = new Audio(paramoreAudio);
        audioRef.current.volume = volumeRef.current;
        audioRef.current.loop = true;

        audioRef.current
            .play()
            .then(() => setNeedsUnlock(false))
            .catch(() => setNeedsUnlock(true));

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.src = '';
            }
        };
    }, []);

    const unlockAudio = useCallback(() => {
        if (!audioRef.current) return;
        audioRef.current
            .play()
            .then(() => setNeedsUnlock(false))
            .catch(() => setNeedsUnlock(true));
    }, []);

    const handleVolumeChange = (e) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        volumeRef.current = newVolume;
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
        }
    };

    const stopBullet = useCallback(() => {
        if (bulletTimerRef.current) {
            clearInterval(bulletTimerRef.current);
            bulletTimerRef.current = null;
        }
    }, []);

    const stopPower = useCallback(() => {
        if (powerTimerRef.current) {
            clearInterval(powerTimerRef.current);
            powerTimerRef.current = null;
        }
    }, []);

    const launchBullet = useCallback(() => {
        const a = angleRef.current;
        if (a >= 0) return;

        let x = 0;
        let y = (a / MAX_ANGLE) * MAX_H;
        let vx = V_0 * Math.cos(a);
        let vy = V_0 * Math.sin(a);

        if (fadeTimerRef.current) {
            clearTimeout(fadeTimerRef.current);
            fadeTimerRef.current = null;
        }

        setBulletFading(false);
        setBulletVisible(true);
        stopBullet();

        bulletTimerRef.current = setInterval(() => {
            vy += GRAVITY;
            y += vy;
            x += vx;

            if (y >= 0) {
                const landX = Math.min(Math.max(x, 0), TRACK_LENGTH);
                setBulletPos({ x: landX, y: 0 });
                const newVol = Math.round((landX / TRACK_LENGTH) * 100) / 100;
                setVolume(newVol);
                volumeRef.current = newVol;
                if (audioRef.current) audioRef.current.volume = newVol;
                stopBullet();
                setBulletFading(true);
                fadeTimerRef.current = setTimeout(() => {
                    setBulletVisible(false);
                    setBulletFading(false);
                    fadeTimerRef.current = null;
                }, 500);
            } else {
                const clampedX = Math.min(Math.max(x, 0), TRACK_LENGTH);
                setBulletPos({ x: clampedX, y });
            }
        }, 1000 / FRAME_RATE);
    }, [stopBullet]);

    const beginCharge = useCallback(() => {
        wasLauncherRef.current = false;
        if (holdTimerRef.current) {
            clearTimeout(holdTimerRef.current);
        }
        holdTimerRef.current = setTimeout(() => {
            wasLauncherRef.current = true;
            setIsPowering(true);
            angleRef.current = 0;
            stopPower();
            powerTimerRef.current = setInterval(() => {
                angleRef.current = Math.max(angleRef.current + O_LAUNCHER, -MAX_ANGLE);
                setIconAngle(angleRef.current);
            }, 1000 / FRAME_RATE);
        }, 300);
    }, [stopPower]);

    const endCharge = useCallback(() => {
        if (holdTimerRef.current) {
            clearTimeout(holdTimerRef.current);
            holdTimerRef.current = null;
        }

        if (wasLauncherRef.current) {
            setIsPowering(false);
            stopPower();
            launchBullet();
            setIconAngle(0);
            angleRef.current = 0;
            wasLauncherRef.current = false;
        } else {
            const currentVol = volumeRef.current;
            if (currentVol > 0) {
                prevVolumeRef.current = currentVol;
                setVolume(0);
                volumeRef.current = 0;
                if (audioRef.current) audioRef.current.volume = 0;
            } else {
                const restored = prevVolumeRef.current || 0.4;
                setVolume(restored);
                volumeRef.current = restored;
                if (audioRef.current) audioRef.current.volume = restored;
            }
        }
    }, [stopPower, launchBullet]);

    const cancelChargeFire = useCallback(() => {
        if (holdTimerRef.current) {
            clearTimeout(holdTimerRef.current);
            holdTimerRef.current = null;
        }

        if (wasLauncherRef.current) {
            setIsPowering(false);
            stopPower();
            launchBullet();
            setIconAngle(0);
            angleRef.current = 0;
            wasLauncherRef.current = false;
        }
    }, [stopPower, launchBullet]);

    const onIconMouseDown = useCallback(
        (e) => {
            if (e.button !== 0) return;
            beginCharge();
        },
        [beginCharge]
    );

    const onIconMouseUp = useCallback(() => {
        endCharge();
    }, [endCharge]);

    const onIconMouseLeave = useCallback(() => {
        cancelChargeFire();
    }, [cancelChargeFire]);

    const onIconTouchStart = useCallback(
        (e) => {
            e.preventDefault();
            touchActiveRef.current = true;
            beginCharge();
        },
        [beginCharge]
    );

    const onIconTouchEnd = useCallback(
        (e) => {
            e.preventDefault();
            if (!touchActiveRef.current) return;
            touchActiveRef.current = false;
            endCharge();
        },
        [endCharge]
    );

    const onIconTouchCancel = useCallback(() => {
        touchActiveRef.current = false;
        cancelChargeFire();
    }, [cancelChargeFire]);

    useEffect(() => {
        return () => {
            stopPower();
            stopBullet();
            if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
            if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
        };
    }, [stopPower, stopBullet]);

    const targetCounter = t('nanaPage.counter');
    const [counterDisplay, setCounterDisplay] = useState('1');

    useEffect(() => {
        let i = 0;
        setCounterDisplay(targetCounter.slice(0, 1) || '1');
        const interval = setInterval(() => {
            i++;
            if (i >= targetCounter.length) {
                clearInterval(interval);
                return;
            }
            setCounterDisplay(targetCounter.slice(0, i + 1));
        }, 60);
        return () => clearInterval(interval);
    }, [targetCounter]);

    const motivos = useMemo(() => {
        const list = t('nanaPage.motivos', { returnObjects: true });
        return Array.isArray(list) ? list : [];
    }, [t]);

    const VolumeIcon = volume === 0 ? VolumeX : Volume2;

    return (
        <div className="nana-page relative">
            <Navbar />
            <div className="nana-bg-mesh" />

            {needsUnlock && (
                <button
                    type="button"
                    className="nana-unlock-audio"
                    onClick={unlockAudio}
                >
                    {t('nanaPage.tapToPlay')}
                </button>
            )}

            {/* Floating Audio Volume Control */}
            <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-[0_8px_32px_0_rgba(185,84,96,0.37)] transition-all duration-300">
                <button
                    type="button"
                    className="launcher-icon-btn"
                    style={{
                        transform: `rotate(${(iconAngle * 180) / Math.PI}deg)`,
                        transition: isPowering ? 'none' : 'transform 0.2s ease-out',
                    }}
                    onMouseDown={onIconMouseDown}
                    onMouseUp={onIconMouseUp}
                    onMouseLeave={onIconMouseLeave}
                    onTouchStart={onIconTouchStart}
                    onTouchEnd={onIconTouchEnd}
                    onTouchCancel={onIconTouchCancel}
                    title="Click = mute · Hold = 🎯"
                    aria-label="Volume control"
                >
                    <VolumeIcon className={volume === 0 ? 'text-white/60' : 'text-white'} size={20} />
                </button>

                <div style={{ position: 'relative' }}>
                    <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={handleVolumeChange}
                        className={`w-24 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full ${bulletVisible ? 'launcher-slider-hidden' : ''}`}
                        aria-label="Volume Control"
                    />
                    {bulletVisible && (
                        <div
                            className={`launcher-bullet${bulletFading ? ' launcher-bullet-fading' : ''}`}
                            style={{
                                position: 'absolute',
                                left: `${Math.min(Math.max((bulletPos.x / TRACK_LENGTH) * 100, 0), 100)}%`,
                                top: `calc(50% + ${bulletPos.y}px)`,
                                transform: 'translate(-50%, -50%)',
                                pointerEvents: 'none',
                            }}
                        />
                    )}
                </div>
            </div>

            {/* Floating particles */}
            <div className="nana-particles" aria-hidden="true">
                {PARTICLE_LAYOUT.map((p, i) => (
                    <span
                        key={i}
                        className="nana-particle"
                        style={{
                            left: `${p.left}%`,
                            animationDelay: `${p.delay}s`,
                            animationDuration: `${p.duration}s`,
                        }}
                    />
                ))}
            </div>

            <motion.div
                className="nana-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <motion.div
                    className="nana-intro"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <p className="nana-greeting">
                        <Trans i18nKey="nanaPage.greeting" components={{ 1: <span className="nana-highlight" /> }} />
                    </p>
                </motion.div>

                <motion.div
                    className="nana-divider"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                />

                <motion.h2
                    className="nana-section-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.0 }}
                >
                    {t('nanaPage.motivosTitle')}
                    <span className="nana-updated">{t('nanaPage.updated')}</span>
                </motion.h2>

                <motion.ul
                    className="nana-motivos-list"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {motivos.map((text, index) => (
                        <motion.li key={index} className="nana-motivo-item" variants={itemVariants}>
                            <span className="nana-motivo-text">{text}</span>
                        </motion.li>
                    ))}
                </motion.ul>

                <div style={{ cursor: 'default' }}>
                    <TimeCounter startDate={new Date('2025-09-24T00:00:00')} />
                </div>

                <UniverseMeter onInfinityTap={openSecret} />

                <motion.div
                    className="nana-counter"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 3.5 }}
                >
                    <span className="nana-counter-text">{counterDisplay}</span>
                </motion.div>
            </motion.div>

            <AnimatePresence>
                {secretOpen && <SecretRoom onClose={() => setSecretOpen(false)} />}
            </AnimatePresence>
        </div>
    );
};

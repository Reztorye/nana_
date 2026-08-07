import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import pibbleImg from '../images/pibble.png';
import adaImg from '../images/ada.png';
import leonImg from '../images/leon.png';
import { WashBelly } from './WashBelly';

const ScrollRevealImage = ({ src, alt, children }) => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    const clipPath = useTransform(
        scrollYProgress,
        [0, 1],
        ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)']
    );

    return (
        <section ref={containerRef} className="intro-scroll-section">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-slate-950">
                <motion.div style={{ clipPath }} className="absolute inset-0 w-full h-full">
                    <div className="relative w-full h-full">
                        <img src={src} alt={alt} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40" />

                        {children && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10 p-4">
                                {children}
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export const IntroScroll = ({ onStartQuiz }) => {
    const { t } = useTranslation();
    const [bellyDone, setBellyDone] = useState(false);

    const handleContinue = () => {
        if (onStartQuiz) {
            onStartQuiz();
        }
    };

    return (
        <>
            <ScrollRevealImage src={adaImg} alt="" />
            <ScrollRevealImage src={leonImg} alt="" />
            <ScrollRevealImage src={pibbleImg} alt="">
                <div className="intro-cta text-center space-y-2">
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-2">
                        {t('intro.title')}
                    </h1>
                    <p className="text-xl md:text-2xl font-light text-white/70 italic">
                        {t('intro.subtitle')}
                    </p>
                    <p className="text-sm md:text-base text-white/50 tracking-widest uppercase mt-6">
                        {t('intro.action')}
                    </p>

                    <div className="intro-wash-wrap">
                        {!bellyDone ? (
                            <WashBelly onComplete={() => setBellyDone(true)} />
                        ) : (
                            <motion.button
                                type="button"
                                onClick={handleContinue}
                                className="mt-6 px-8 py-3 rounded-full text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
                                style={{ backgroundColor: '#722F37' }}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                {t('intro.continue')}
                            </motion.button>
                        )}
                    </div>
                </div>
            </ScrollRevealImage>
        </>
    );
};

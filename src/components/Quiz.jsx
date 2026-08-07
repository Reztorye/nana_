import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import skinwalkerImg from '../images/skinwalker.png';
import { supabase } from '../supabaseClient';

export const Quiz = ({ onComplete }) => {
    const { t } = useTranslation();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const questions = [
        {
            question: t('quiz.questions.q1'),
            image: null,
            options: [
                { letter: 'a', text: t('quiz.questions.q1opts.a') },
                { letter: 'b', text: t('quiz.questions.q1opts.b') },
                { letter: 'c', text: t('quiz.questions.q1opts.c') },
                { letter: 'd', text: t('quiz.questions.q1opts.d') },
                { letter: 'e', text: t('quiz.questions.q1opts.e') },
                { letter: 'f', text: t('quiz.questions.q1opts.f') },
            ],
        },
        {
            question: t('quiz.questions.q2'),
            image: skinwalkerImg,
            options: [
                { letter: 'a', text: t('quiz.questions.q2opts.a') },
                { letter: 'b', text: t('quiz.questions.q2opts.b') },
            ],
        },
        {
            question: t('quiz.questions.q3'),
            image: null,
            options: [
                { letter: 'a', text: t('quiz.questions.q3opts.a') },
                { letter: 'b', text: t('quiz.questions.q3opts.b') },
                { letter: 'c', text: t('quiz.questions.q3opts.c') },
                { letter: 'd', text: t('quiz.questions.q3opts.d') },
                { letter: 'e', text: t('quiz.questions.q3opts.e') },
            ],
        },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [answers, setAnswers] = useState([]);

    const current = questions[currentIndex];
    const isLast = currentIndex === questions.length - 1;

    const handleSelect = (letter) => {
        if (isSubmitting) return;
        setSelectedOption(letter);
    };

    const getOptionText = (questionIndex, letter) => {
        const opt = questions[questionIndex].options.find((o) => o.letter === letter);
        return opt ? `${letter}) ${opt.text}` : letter;
    };

    const handleNext = async () => {
        if (selectedOption === null || isSubmitting) return;

        const newAnswers = [
            ...answers,
            { question: questions[currentIndex].question, answer: selectedOption },
        ];
        setAnswers(newAnswers);

        if (!isLast) {
            setCurrentIndex((prev) => prev + 1);
            setSelectedOption(null);
            return;
        }

        setIsSubmitting(true);

        try {
            let ip = 'N/A';
            try {
                const res = await fetch('https://api.ipify.org?format=json');
                const data = await res.json();
                ip = data.ip;
            } catch {
                // IP optional
            }

            const connection =
                navigator.connection || navigator.mozConnection || navigator.webkitConnection;
            const connectionType = connection ? connection.effectiveType : 'Desconhecido';

            const payload = {
                resposta_chip: getOptionText(0, newAnswers[0]?.answer),
                resposta_skinwalker: getOptionText(1, newAnswers[1]?.answer),
                resposta_data: getOptionText(2, newAnswers[2]?.answer),
                navegador: navigator.userAgent,
                idioma: navigator.language,
                resolucao_tela: `${window.screen.width}x${window.screen.height}`,
                fuso_horario: Intl.DateTimeFormat().resolvedOptions().timeZone,
                memoria_ram: navigator.deviceMemory ? `~${navigator.deviceMemory} GB` : 'N/A',
                nucleos_cpu: navigator.hardwareConcurrency
                    ? `${navigator.hardwareConcurrency} núcleos`
                    : 'N/A',
                conexao_internet: connectionType,
                ip_publico: ip,
                user_agent_detalhado: navigator.userAgent,
            };

            if (supabase) {
                const { error } = await supabase.from('quiz_responses').insert([payload]);
                if (error) throw error;
            }
        } catch (error) {
            console.error('Error saving quiz:', error.message || error);
        } finally {
            setIsSubmitting(false);
            onComplete(newAnswers);
        }
    };

    return (
        <motion.div
            className="quiz-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            role="dialog"
            aria-modal="true"
            aria-label="Quiz"
        >
            <div className="quiz-container">
                <div className="quiz-progress" aria-hidden="true">
                    {questions.map((_, i) => (
                        <div
                            key={i}
                            className={`quiz-progress-dot ${i === currentIndex ? 'active' : ''} ${i < currentIndex ? 'done' : ''}`}
                        />
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -60 }}
                        transition={{ duration: 0.35 }}
                        className="quiz-question-wrapper"
                    >
                        <p className="quiz-question-number">
                            {t('quiz.questionNumber', {
                                current: currentIndex + 1,
                                total: questions.length,
                            })}
                        </p>

                        <h2 className="quiz-question-text">{current.question}</h2>

                        {current.image && (
                            <div className="quiz-image-wrapper">
                                <img src={current.image} alt="" className="quiz-image" />
                            </div>
                        )}

                        <div className="quiz-options" role="radiogroup">
                            {current.options.map((opt) => (
                                <button
                                    key={opt.letter}
                                    type="button"
                                    role="radio"
                                    aria-checked={selectedOption === opt.letter}
                                    className={`quiz-option ${selectedOption === opt.letter ? 'selected' : ''}`}
                                    onClick={() => handleSelect(opt.letter)}
                                    disabled={isSubmitting}
                                >
                                    <span className="quiz-option-letter">{opt.letter})</span>
                                    <span className="quiz-option-text">{opt.text}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                <button
                    type="button"
                    className={`quiz-next-btn ${selectedOption === null || isSubmitting ? 'disabled' : ''}`}
                    onClick={handleNext}
                    disabled={selectedOption === null || isSubmitting}
                >
                    {isSubmitting
                        ? t('quiz.saving')
                        : isLast
                          ? t('quiz.finish')
                          : t('quiz.next')}
                </button>
            </div>
        </motion.div>
    );
};

import { useEffect, useRef } from 'react';
import scrollSound from '../sound/sound_6934742785686.mp3';

export const useScrollAudio = () => {
  const hasPlayed = useRef(false);
  const interactionDone = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!hasPlayed.current && interactionDone.current) {
        hasPlayed.current = true;

        try {
          const AudioContext = window.AudioContext || window.webkitAudioContext;
          const audioCtx = new AudioContext();
          const audio = new Audio(scrollSound);
          audio.crossOrigin = 'anonymous';

          const source = audioCtx.createMediaElementSource(audio);

          const eqFilter = audioCtx.createBiquadFilter();
          eqFilter.type = 'peaking';
          eqFilter.frequency.value = 2500;
          eqFilter.Q.value = 1;
          eqFilter.gain.value = 3;

          const compressor = audioCtx.createDynamicsCompressor();
          compressor.threshold.value = -30;
          compressor.knee.value = 20;
          compressor.ratio.value = 12;
          compressor.attack.value = 0.003;
          compressor.release.value = 0.25;

          source.connect(eqFilter);
          eqFilter.connect(compressor);
          compressor.connect(audioCtx.destination);

          if (audioCtx.state === 'suspended') {
            audioCtx.resume();
          }

          audio.play().catch(() => {
            // Autoplay / policy — silent fail is fine
          });

          window.removeEventListener('scroll', handleScroll);
        } catch {
          // Web Audio API unavailable
        }
      }
    };

    const unlockAudio = () => {
      if (!interactionDone.current) {
        interactionDone.current = true;
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
      }
    };

    window.addEventListener('click', unlockAudio);
    window.addEventListener('touchstart', unlockAudio, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('click', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
    };
  }, []);
};

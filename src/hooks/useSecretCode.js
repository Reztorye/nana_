import { useEffect, useRef } from 'react';

/** Classic Konami sequence — works on desktop keyboards. */
const KONAMI = [
    'ArrowUp',
    'ArrowUp',
    'ArrowDown',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'ArrowLeft',
    'ArrowRight',
    'b',
    'a',
];

/**
 * Listens for Konami code. Call `onUnlock` once when matched.
 * Mobile-friendly unlock should be handled separately (e.g. multi-tap).
 */
export function useSecretCode(onUnlock, enabled = true) {
    const indexRef = useRef(0);
    const unlockedRef = useRef(false);

    useEffect(() => {
        if (!enabled) return undefined;

        const onKeyDown = (e) => {
            if (unlockedRef.current) return;
            if (e.metaKey || e.ctrlKey || e.altKey) return;

            const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            const expected = KONAMI[indexRef.current];
            const expectedNorm = expected.length === 1 ? expected.toLowerCase() : expected;

            if (key === expectedNorm) {
                indexRef.current += 1;
                if (indexRef.current >= KONAMI.length) {
                    unlockedRef.current = true;
                    indexRef.current = 0;
                    onUnlock?.();
                }
            } else {
                // Allow restarting if the mistyped key is the start of the sequence
                indexRef.current = key === (KONAMI[0].length === 1 ? KONAMI[0].toLowerCase() : KONAMI[0]) ? 1 : 0;
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onUnlock, enabled]);
}

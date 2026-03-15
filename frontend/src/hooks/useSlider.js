import { useState, useEffect, useCallback } from 'react';

function useSlider(length, interval) {
    const [index, setIndex] = useState(0);
    
    const next = useCallback(() => {
        setIndex((prev) => (prev + 1) % length)
    }, [length]);

    const prev = useCallback(() => {
        setIndex((prev) => (prev - 1 + length) % length)
    }, [length]);

    const goTo = (i) => setIndex(i);

    useEffect(() => {
        const timer = setInterval(next, interval);
        return () => clearInterval(timer);
    }, [next, interval])

    return { index, next, prev, goTo };
};

export default useSlider;
/* eslint-disable react/prop-types */
import { useEffect, useRef } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

/** Counts from 0 to `value` the first time it scrolls into view. */
const CountUp = ({ value = 0, duration = 1.6 }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.6 });
    const reduce = useReducedMotion();

    useEffect(() => {
        const node = ref.current;
        const target = Number(value) || 0;
        if (!node) return;
        if (!inView || reduce) {
            node.textContent = reduce ? target.toLocaleString() : '0';
            return;
        }
        const controls = animate(0, target, {
            duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: v => { node.textContent = Math.round(v).toLocaleString(); },
        });
        return () => controls.stop();
    }, [inView, value, reduce, duration]);

    return <span ref={ref} className="tabular-nums">0</span>;
};

export default CountUp;

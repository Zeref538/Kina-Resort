import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Fades + lifts children into view on scroll — replays in both scroll directions.
// fromTo pins the exact end state (y:0, opacity:1) so items always land flush.
export default function Reveal({ children, y = 40, stagger = 0.12, className = '' }) {
  const ref = useRef(null);
  useGSAP(() => {
    gsap.fromTo(
      ref.current.children,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger,
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          end: 'bottom 8%',
          // reveal on enter (down), hide + re-reveal when scrolling back up/down
          toggleActions: 'play reverse restart reverse'
        }
      }
    );
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}

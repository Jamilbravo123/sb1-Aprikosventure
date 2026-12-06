import { useRef, useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '../../../lib/gsap';

const ROTATION_WORDS = ['CO-FOUND', 'LICENSE', 'OPERATE', 'SCALE'];
const TYPE_SPEED = 80;   // ms per character
const DELETE_SPEED = 50;  // ms per character delete
const HOLD_DELAY = 1400;  // ms to hold completed word

export default function HeroHeading() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Start with the first word already typed, so the box is never empty on first paint
  const [displayText, setDisplayText] = useState(ROTATION_WORDS[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  useGSAP(() => {
    if (!containerRef.current) return;

    const words = containerRef.current.querySelectorAll('.hero-word');
    gsap.from(words, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.06,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  // Blinking cursor
  useEffect(() => {
    const blink = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 530);
    return () => clearInterval(blink);
  }, []);

  // Typewriter effect
  useEffect(() => {
    const currentWord = ROTATION_WORDS[wordIndex];

    if (!isDeleting && displayText === currentWord) {
      // Word complete — hold, then start deleting
      const holdTimer = setTimeout(() => setIsDeleting(true), HOLD_DELAY);
      return () => clearTimeout(holdTimer);
    }

    if (isDeleting && displayText === '') {
      // Deletion complete — move to next word
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % ROTATION_WORDS.length);
      return;
    }

    const speed = isDeleting ? DELETE_SPEED : TYPE_SPEED;
    const timer = setTimeout(() => {
      if (isDeleting) {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
      } else {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <div ref={containerRef} className="text-center">
      <h1 className="font-display text-[clamp(3rem,7vw,4.5rem)] font-bold leading-[1.1] tracking-tight text-white">
        <span className="hero-word inline-block">Nordic</span>{' '}
        <span className="hero-word inline-block">Standards.</span>{' '}
        <br />
        <span className="hero-word inline-block text-gold italic">Frontier</span>{' '}
        <span className="hero-word inline-block">Scale.</span>
      </h1>

      <div className="flex items-center justify-center gap-3 mt-8" aria-hidden="true">
        <span className="text-[#808080] text-xs tracking-[3px] uppercase">WE</span>
        <div className="bg-gold/[0.06] border border-gold/[0.12] rounded-lg px-5 py-2 min-w-[140px]">
          <span className="text-gold-light text-sm font-semibold tracking-wider">
            {displayText}
          </span>
          <span
            className="text-gold-light text-sm font-light ml-[1px] transition-opacity duration-100"
            style={{ opacity: cursorVisible ? 1 : 0 }}
          >
            |
          </span>
        </div>
      </div>
    </div>
  );
}

import { useRef, useEffect, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, reduceMotion } from '../../../lib/gsap';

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
    if (!containerRef.current || reduceMotion) return;

    const words = containerRef.current.querySelectorAll('.hero-word');
    gsap.from(words, {
      y: 34,
      opacity: 0,
      duration: 0.9,
      stagger: 0.07,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  // Blinking cursor
  useEffect(() => {
    if (reduceMotion) return;
    const blink = setInterval(() => {
      setCursorVisible((v) => !v);
    }, 530);
    return () => clearInterval(blink);
  }, []);

  // Typewriter effect — holds on the first word when reduced motion is requested
  useEffect(() => {
    if (reduceMotion) return;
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
    <div ref={containerRef}>
      {/* Roman and italic share one weight (600) so the two lines carry the same colour */}
      <h1
        className="font-display font-semibold text-paper"
        style={{ fontSize: 'clamp(2.75rem, 1rem + 5.4vw, 5.75rem)', lineHeight: 0.98, letterSpacing: '-0.022em' }}
      >
        <span className="hero-word inline-block">Nordic</span>{' '}
        <span className="hero-word inline-block">Standards.</span>{' '}
        <br />
        <span className="hero-word inline-block text-gold italic">Frontier</span>{' '}
        <span className="hero-word inline-block">Scale.</span>
      </h1>

      <div className="hero-fade mt-8 flex items-center gap-4 max-lg:justify-center" aria-hidden="true">
        <span className="hidden h-px w-10 bg-gold/70 lg:block" />
        <p className="font-display text-[22px] italic leading-none text-mist sm:text-[24px]">
          We{' '}
          <span className="lowercase text-gold-light">{displayText}</span>
          <span
            className="ml-[2px] inline-block h-[0.95em] w-[1.5px] translate-y-[0.12em] bg-gold-light transition-opacity duration-100"
            style={{ opacity: cursorVisible ? 1 : 0 }}
          />
        </p>
      </div>
    </div>
  );
}

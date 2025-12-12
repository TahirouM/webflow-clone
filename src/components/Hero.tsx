'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (visualRef.current) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.3;
        visualRef.current.style.transform = `translateY(${rate}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            <span className={styles.titleLine}>Smarter sites</span>
            <span className={styles.titleLine}>start here</span>
          </h1>
          <h2 className={styles.heroSubtitle}>
            Where creativity drives performance
          </h2>
          <p className={styles.heroDescription}>
            With Webflow's AI-native platform, you can create, manage, and optimize personalized web experiences that drive real results — faster than ever.
          </p>
          <div className={styles.heroCta}>
            <Link href="#" className={`${styles.btn} ${styles.btnPrimary}`}>
              Get started
            </Link>
            <Link href="#" className={`${styles.btn} ${styles.btnSecondary}`}>
              Talk to sales
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual} ref={visualRef}>
          <div className={styles.visualWrapper}>
            <div className={styles.deviceMockup}>
              <picture>
                <source media="(min-width: 768px)" srcSet="/images/hero-desktop.webp" />
                <Image
                  src="/images/hero-tablet.webp"
                  alt="Webflow designer interface"
                  width={1200}
                  height={700}
                  className={styles.mockupImage}
                  priority
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

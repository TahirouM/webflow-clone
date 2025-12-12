'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Features.module.css';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: '🎨',
    title: 'Visual design',
    description: 'Build visually with complete control over HTML, CSS, and JavaScript'
  },
  {
    icon: '⚡',
    title: 'Interactions',
    description: 'Create powerful animations and interactions without code'
  },
  {
    icon: '📊',
    title: 'CMS',
    description: 'Manage dynamic content with a flexible, visual content management system'
  },
  {
    icon: '🚀',
    title: 'Hosting',
    description: 'Launch with fast, reliable hosting powered by AWS and Fastly'
  }
];

export default function Features() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target as HTMLDivElement);
            if (index !== -1) {
              setTimeout(() => {
                setVisibleCards(prev => new Set(prev).add(index));
              }, index * 100);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Everything you need to grow</h2>
          <p className={styles.sectionSubtitle}>Powerful features for modern teams</p>
        </div>
        <div className={styles.featuresGrid}>
          {features.map((feature, index) => (
            <div
              key={index}
              ref={el => { cardsRef.current[index] = el; }}
              className={`${styles.featureCard} ${visibleCards.has(index) ? styles.visible : ''}`}
            >
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDescription}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

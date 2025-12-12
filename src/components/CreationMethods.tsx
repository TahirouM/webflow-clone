'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './CreationMethods.module.css';

interface MethodCard {
  id: string;
  badge?: string;
  title: string;
  image: string;
  description: string;
  link: string;
  linkText: string;
}

const methods: MethodCard[] = [
  {
    id: 'ai',
    badge: 'Beta',
    title: 'AI site builder',
    image: '/images/ai-builder.avif',
    description: 'Quickly generate a custom website.',
    link: '#',
    linkText: 'Try AI site builder'
  },
  {
    id: 'template',
    title: 'Template',
    image: '/images/template-maeve.avif',
    description: 'Start with a design that fits your needs.',
    link: '#',
    linkText: 'Browse templates'
  },
  {
    id: 'blank',
    title: 'Blank site',
    image: '/images/blank-site.svg',
    description: 'Build a custom site from scratch.',
    link: '#',
    linkText: 'Start from scratch'
  }
];

export default function CreationMethods() {
  const [visibleCards, setVisibleCards] = useState<Set<string>>(new Set());
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = cardsRef.current.indexOf(entry.target as HTMLAnchorElement);
            if (index !== -1) {
              setTimeout(() => {
                setVisibleCards(prev => new Set(prev).add(methods[index].id));
              }, index * 100);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    cardsRef.current.forEach(card => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.creationMethods}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>How do you want to build?</h2>
        </div>
        <div className={styles.methodsGrid}>
          {methods.map((method, index) => (
            <Link
              key={method.id}
              href={method.link}
              ref={el => { cardsRef.current[index] = el; }}
              className={`${styles.methodCard} ${visibleCards.has(method.id) ? styles.visible : ''}`}
              data-method={method.id}
            >
              <div className={styles.cardHeader}>
                {method.badge && (
                  <span className={styles.cardBadge}>{method.badge}</span>
                )}
                <h3 className={styles.cardTitle}>{method.title}</h3>
              </div>
              <div className={styles.cardImage}>
                <Image
                  src={method.image}
                  alt={method.title}
                  width={800}
                  height={500}
                  className={styles.image}
                />
              </div>
              <div className={styles.cardFooter}>
                <p className={styles.cardDescription}>{method.description}</p>
                <span className={styles.cardLink}>
                  {method.linkText}
                  <span className={styles.arrowIcon}>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className={styles.secondaryCta}>
          <p className={styles.ctaText}>Building at scale?</p>
          <Link href="#" className={styles.ctaLink}>
            Talk to sales →
          </Link>
        </div>
      </div>
    </section>
  );
}

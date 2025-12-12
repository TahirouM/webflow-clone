'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './AnnouncementBar.module.css';

const announcements = [
  {
    id: 1,
    text: "Building a best-in-class revenue-generating website in 2026",
    cta: "Read now",
    link: "#"
  },
  {
    id: 2,
    text: "Check your AEO readiness",
    cta: "Get your assessment",
    link: "#"
  },
  {
    id: 3,
    text: "Generate full-stack web apps in Webflow",
    cta: "Learn more",
    link: "#"
  }
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % announcements.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  const currentAnnouncement = announcements[currentIndex];

  return (
    <div className={styles.announcementBar}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.text}>{currentAnnouncement.text}</span>
          <Link href={currentAnnouncement.link} className={styles.cta}>
            {currentAnnouncement.cta} →
          </Link>
        </div>
        <button
          className={styles.closeBtn}
          onClick={() => setIsVisible(false)}
          aria-label="Close announcement"
        >
          ✕
        </button>
      </div>
      <div className={styles.indicators}>
        {announcements.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicator} ${index === currentIndex ? styles.active : ''}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to announcement ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './StatsCarousel.module.css';

const stats = [
  {
    logos: ['/images/logo-verifone.svg', '/images/logo-ncr.svg'],
    stat: '10x',
    description: 'In cost savings annually',
    link: '#'
  },
  {
    logos: ['/images/logo-monday-real.svg', '/images/logo-spotify.svg', '/images/logo-ted-real.svg', '/images/logo-dropbox.svg'],
    stat: '67%',
    description: 'decrease in dev ticketing',
    link: '#'
  },
  {
    logos: ['/images/logo-greenhouse.svg', '/images/logo-clear.svg', '/images/logo-orangetheory.svg'],
    stat: '$6M',
    description: 'in cost savings annually',
    link: '#'
  },
  {
    logos: ['/images/logo-checkout.svg', '/images/logo-soundcloud.svg', '/images/logo-walker.svg'],
    stat: '56%',
    description: 'increase in form fills',
    link: '#'
  },
  {
    logos: ['/images/logo-reddit.svg', '/images/logo-docusign-real.svg'],
    stat: '1,170%',
    description: 'increase in traffic YoY',
    link: '#'
  },
  {
    logos: ['/images/logo-abm.svg'],
    stat: '$200M',
    description: 'in new pipeline generated post-site launch',
    link: '#'
  },
  {
    logos: ['/images/logo-nyt-real.svg', '/images/logo-ideo-real.svg', '/images/logo-upwork.svg', '/images/logo-discord.svg', '/images/logo-lattice.svg'],
    stat: '+20%',
    description: 'increase in site-wide conversion',
    link: '#'
  }
];

export default function StatsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className={styles.statsCarousel}>
      <div className={styles.carouselWrapper}>
        <div className={styles.track} ref={scrollRef}>
          {/* Duplicate for seamless loop */}
          {[...stats, ...stats].map((item, index) => (
            <div key={index} className={styles.statCard}>
              <div className={styles.logos}>
                {item.logos.map((logo, i) => (
                  <div key={i} className={styles.logoWrapper}>
                    <Image src={logo} alt="Company logo" width={100} height={40} />
                  </div>
                ))}
              </div>
              <div className={styles.statContent}>
                <div className={styles.statNumber}>{item.stat}</div>
                <p className={styles.statDescription}>{item.description}</p>
                <Link href={item.link} className={styles.statLink}>
                  Read story
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

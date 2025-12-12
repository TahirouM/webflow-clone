'use client';

import Image from 'next/image';
import styles from './SocialProof.module.css';

const logos = [
  { name: 'IDEO', src: '/images/logo-ideo-real.svg' },
  { name: 'Monday.com', src: '/images/logo-monday-real.svg' },
  { name: 'BBDO', src: '/images/logo-bbdo-real.svg' },
  { name: 'The New York Times', src: '/images/logo-nyt-real.svg' },
  { name: 'TED', src: '/images/logo-ted-real.svg' },
  { name: 'DocuSign', src: '/images/logo-docusign-real.svg' },
];

export default function SocialProof() {
  return (
    <section className={styles.socialProof}>
      <div className={styles.container}>
        <p className={styles.proofText}>Trusted by teams at</p>
        <div className={styles.logoMarquee}>
          <div className={styles.marqueeTrack}>
            {/* Duplicate logos for seamless loop */}
            {[...logos, ...logos].map((logo, index) => (
              <div key={`${logo.name}-${index}`} className={styles.logoItem}>
                <Image
                  src={logo.src}
                  alt={logo.name}
                  width={140}
                  height={40}
                  className={styles.logoImage}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import Link from 'next/link';
import styles from './PlatformFeatures.module.css';

export default function PlatformFeatures() {
  return (
    <section className={styles.platformFeatures}>
      <div className={styles.container}>
        <h2 className={styles.mainTitle}>
          The website experience platform for high-performing brands
        </h2>

        <div className={styles.featuresGrid}>
          <div className={styles.feature}>
            <h3 className={styles.featureTitle}>Build powerful brand experiences</h3>
          </div>
          <div className={styles.feature}>
            <h3 className={styles.featureTitle}>Manage content that converts, at scale</h3>
          </div>
          <div className={styles.feature}>
            <h3 className={styles.featureTitle}>Optimize for conversion with AI</h3>
          </div>
        </div>

        <p className={styles.description}>
          With the advent of AI, your brand has never mattered more. A good-looking site isn't enough; to stay relevant, you need dynamic digital experiences that resonate with humans and are readable by bots. You need Webflow's AI-native website experience platform.
        </p>

        <div className={styles.cta}>
          <Link href="#" className={styles.ctaButton}>
            Discover Webflow AI
          </Link>
        </div>
      </div>
    </section>
  );
}

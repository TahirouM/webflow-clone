import Link from 'next/link';
import styles from './FinalCTA.module.css';

export default function FinalCTA() {
  return (
    <section className={styles.finalCTA}>
      <div className={styles.container}>
        <h2 className={styles.title}>Make creativity your competitive edge</h2>
        <p className={styles.subtitle}>Bring your boldest ideas to life with Webflow.</p>

        <div className={styles.buttons}>
          <Link href="#" className={`${styles.btn} ${styles.btnPrimary}`}>
            Get started — it's free
          </Link>
          <Link href="#" className={`${styles.btn} ${styles.btnSecondary}`}>
            Talk to sales
          </Link>
        </div>

        <div className={styles.showcase}>
          <div className={styles.showcaseGrid}>
            {[
              { name: 'Jasper AI', url: '#' },
              { name: 'Aether 1', url: '#' },
              { name: 'Cula', url: '#' },
              { name: 'Palmer Dinnerware', url: '#' },
              { name: 'Siena Film Festival', url: '#' },
              { name: 'Normal Computing', url: '#' },
              { name: 'Giulia Gartner', url: '#' }
            ].map((site, index) => (
              <div key={index} className={styles.showcaseCard}>
                <div className={styles.showcaseImage}>
                  <div className={styles.placeholderImage}></div>
                </div>
                <div className={styles.showcaseInfo}>
                  <span className={styles.siteName}>{site.name}</span>
                  <Link href={site.url} className={styles.viewLink}>
                    View website ↗
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

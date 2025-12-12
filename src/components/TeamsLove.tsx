import Link from 'next/link';
import styles from './TeamsLove.module.css';

const categories = [
  {
    title: 'Agility',
    description: 'Create and launch web experiences, fast — no more waiting for dev resources',
    links: [
      'Build web experiences in a visual canvas',
      'Create, edit, and manage content in a visual, composable CMS',
      'Empower everyone with page building and templates',
      'Generate production-ready apps and reusable components with AI',
      'Create faster with Webflow\'s AI Assistant'
    ]
  },
  {
    title: 'Impact',
    description: 'Drive real results while preserving your brand. Test, iterate, and discover what works.',
    links: [
      'Understand what works with native analytics',
      'Optimize for conversion with AI-powered personalization',
      'Reach a global audience with AI-powered localization',
      'Drive traffic to your site with built-in tools for SEO and AEO'
    ]
  },
  {
    title: 'Scale',
    description: 'Unlock creativity for the entire marketing team, so you can scale together — safely and reliably',
    links: [
      'Work together with real-time collaboration',
      'Manage changes with comments, approvals, version controls, and rollback capabilities',
      'Stay on-brand with design systems and shared libraries'
    ]
  }
];

export default function TeamsLove() {
  return (
    <section className={styles.teamsLove}>
      <div className={styles.container}>
        <h2 className={styles.title}>
          <span className={styles.titleEverything}>Everything</span> marketing teams{' '}
          <span className={styles.titleLove}>love</span> about Webflow
        </h2>

        <div className={styles.grid}>
          {categories.map((category, index) => (
            <div key={index} className={styles.category}>
              <div className={styles.categoryHeader}>
                <h3 className={styles.categoryTitle}>{category.title}</h3>
                <p className={styles.categoryDescription}>{category.description}</p>
              </div>
              <ul className={styles.linksList}>
                {category.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link href="#" className={styles.link}>
                      {link}
                      <span className={styles.arrow}>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

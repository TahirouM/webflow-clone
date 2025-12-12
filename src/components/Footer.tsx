import Link from 'next/link';
import styles from './Footer.module.css';

interface FooterLink {
  label: string;
  href: string;
  badge?: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const footerSections: Record<string, FooterSection> = {
  product: {
    title: 'Product',
    links: [
      { label: 'Platform', href: '#' },
      { label: 'Design', href: '#' },
      { label: 'Edit mode', href: '#' },
      { label: 'Interactions', href: '#' },
      { label: 'GSAP', href: '#' },
      { label: 'Page building', href: '#' },
      { label: 'Shared Libraries', href: '#' },
      { label: 'CMS', href: '#' },
      { label: 'Hosting', href: '#' },
      { label: 'Localization', href: '#' },
      { label: 'Security', href: '#' },
      { label: 'Ecommerce', href: '#' },
      { label: 'Analyze', href: '#' },
      { label: 'Optimize', href: '#' },
      { label: 'SEO', href: '#' },
      { label: 'Webflow Cloud', href: '#' },
      { label: 'DevLink', href: '#', badge: 'Labs' },
      { label: 'Figma to Webflow', href: '#', badge: 'Labs' },
      { label: 'Accessibility', href: '#' },
      { label: 'AI', href: '#' }
    ]
  },
  solutions: {
    title: 'Solutions',
    links: [
      { label: 'Enterprise', href: '#' },
      { label: 'Startups', href: '#' },
      { label: 'Global alliances', href: '#' },
      { label: 'Agencies', href: '#' },
      { label: 'Freelancers', href: '#' },
      { label: 'Classrooms', href: '#' }
    ]
  },
  resources: {
    title: 'Resources',
    links: [
      { label: 'University', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Customer stories', href: '#' },
      { label: 'Webinars & ebooks', href: '#' },
      { label: 'Apps', href: '#' },
      { label: 'Libraries', href: '#' },
      { label: 'Templates', href: '#' },
      { label: 'Developers', href: '#' },
      { label: 'Made in Webflow', href: '#' },
      { label: 'Glossary', href: '#' },
      { label: 'Livestreams', href: '#' },
      { label: 'The Webflow Way', href: '#' }
    ]
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#', badge: "We're hiring" },
      { label: 'Press', href: '#' },
      { label: 'Webflow Ventures', href: '#' },
      { label: 'Webflow Shop', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Privacy policy', href: '#' },
      { label: 'Cookie policy', href: '#' },
      { label: 'Accessibility statement', href: '#' }
    ]
  },
  compare: {
    title: 'Compare',
    links: [
      { label: 'Contentful', href: '#' },
      { label: 'Framer', href: '#' },
      { label: 'Sitecore', href: '#' },
      { label: 'Wix', href: '#' },
      { label: 'WordPress', href: '#' }
    ]
  },
  community: {
    title: 'Community',
    links: [
      { label: 'Discover the community', href: '#' },
      { label: 'Partner with Webflow', href: '#' },
      { label: 'Certified Partners', href: '#' },
      { label: 'Become a template designer', href: '#' },
      { label: 'Become an affiliate', href: '#' },
      { label: 'Become a Global Leader', href: '#' },
      { label: 'Find a meetup near you', href: '#' }
    ]
  },
  help: {
    title: 'Get help',
    links: [
      { label: 'Support', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Status', href: '#' },
      { label: 'Forum', href: '#' },
      { label: 'Wishlist', href: '#' }
    ]
  }
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          {Object.entries(footerSections).map(([key, section]) => (
            <div key={key} className={styles.footerCol}>
              <h4 className={styles.footerTitle}>{section.title}</h4>
              <ul className={styles.footerLinks}>
                {section.links.map((link, index) => (
                  <li key={index}>
                    <Link href={link.href}>
                      {link.label}
                      {link.badge && <span className={styles.badge}>{link.badge}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.footerBottom}>
          <p>© 2025 Webflow, Inc. All rights reserved</p>
          <div className={styles.footerMeta}>
            <span>Webflow's homepage</span>
            <Link href="#" className={styles.madeIn}>Made in Webflow</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

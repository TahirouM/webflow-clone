'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);
  const [hideHeader, setHideHeader] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll <= 0) {
        setHideHeader(false);
      } else if (currentScroll > lastScroll && currentScroll > 100) {
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }

      setIsScrolled(currentScroll > 0);
      setLastScroll(currentScroll);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  return (
    <header className={`${styles.header} ${hideHeader ? styles.hidden : ''}`}>
      <div className={styles.container}>
        <nav className={styles.navbar}>
          <div className={styles.navLeft}>
            <Link href="/" className={styles.logo}>
              webflow
            </Link>
            <ul className={styles.navMenu}>
              {/* Platform Dropdown */}
              <li className={styles.navItem}
                  onMouseEnter={() => setActiveDropdown('platform')}
                  onMouseLeave={() => setActiveDropdown(null)}>
                <button className={styles.navLink}>
                  Platform <span className={styles.arrow}>▼</span>
                </button>
                {activeDropdown === 'platform' && (
                  <div className={styles.dropdownMenu}>
                    <div className={styles.dropdownGrid}>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Build</h4>
                        <Link href="#" className={styles.dropdownItem}>Design</Link>
                        <Link href="#" className={styles.dropdownItem}>Edit Mode</Link>
                        <Link href="#" className={styles.dropdownItem}>Interactions</Link>
                        <Link href="#" className={styles.dropdownItem}>Page building</Link>
                        <Link href="#" className={styles.dropdownItem}>Shared Libraries</Link>
                      </div>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Manage</h4>
                        <Link href="#" className={styles.dropdownItem}>CMS</Link>
                        <Link href="#" className={styles.dropdownItem}>Hosting</Link>
                        <Link href="#" className={styles.dropdownItem}>Localization</Link>
                        <Link href="#" className={styles.dropdownItem}>Security</Link>
                      </div>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Optimize</h4>
                        <Link href="#" className={styles.dropdownItem}>Analyze</Link>
                        <Link href="#" className={styles.dropdownItem}>Optimize</Link>
                        <Link href="#" className={styles.dropdownItem}>SEO</Link>
                      </div>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Extend</h4>
                        <Link href="#" className={styles.dropdownItem}>Apps</Link>
                        <Link href="#" className={styles.dropdownItem}>Figma to Webflow</Link>
                        <Link href="#" className={styles.dropdownItem}>
                          Webflow Cloud <span className={styles.badge}>new</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* Solutions Dropdown */}
              <li className={styles.navItem}
                  onMouseEnter={() => setActiveDropdown('solutions')}
                  onMouseLeave={() => setActiveDropdown(null)}>
                <button className={styles.navLink}>
                  Solutions <span className={styles.arrow}>▼</span>
                </button>
                {activeDropdown === 'solutions' && (
                  <div className={styles.dropdownMenu}>
                    <div className={styles.dropdownGrid}>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Webflow for</h4>
                        <Link href="#" className={styles.dropdownItem}>Enterprise</Link>
                        <Link href="#" className={styles.dropdownItem}>Brand & Creative Marketing</Link>
                        <Link href="#" className={styles.dropdownItem}>Performance Marketers</Link>
                        <Link href="#" className={styles.dropdownItem}>Digital Experience Marketers</Link>
                        <Link href="#" className={styles.dropdownItem}>Marketing Ops</Link>
                        <Link href="#" className={styles.dropdownItem}>Agencies</Link>
                        <Link href="#" className={styles.dropdownItem}>Freelancers</Link>
                        <Link href="#" className={styles.dropdownItem}>Global Alliances</Link>
                        <Link href="#" className={styles.dropdownItem}>Startups</Link>
                        <Link href="#" className={styles.dropdownItem}>Classrooms</Link>
                      </div>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Answer Engine Optimization</h4>
                        <Link href="#" className={styles.dropdownItem}>Learn more about AEO</Link>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* Resources Dropdown */}
              <li className={styles.navItem}
                  onMouseEnter={() => setActiveDropdown('resources')}
                  onMouseLeave={() => setActiveDropdown(null)}>
                <button className={styles.navLink}>
                  Resources <span className={styles.arrow}>▼</span>
                </button>
                {activeDropdown === 'resources' && (
                  <div className={styles.dropdownMenu}>
                    <div className={styles.dropdownGrid}>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Get started</h4>
                        <Link href="#" className={styles.dropdownItem}>Templates</Link>
                        <Link href="#" className={styles.dropdownItem}>Made in Webflow</Link>
                        <Link href="#" className={styles.dropdownItem}>Hire Certified Partner</Link>
                        <Link href="#" className={styles.dropdownItem}>Developers</Link>
                      </div>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Learn</h4>
                        <Link href="#" className={styles.dropdownItem}>Webflow University</Link>
                        <Link href="#" className={styles.dropdownItem}>Blog</Link>
                        <Link href="#" className={styles.dropdownItem}>Webinars & ebooks</Link>
                        <Link href="#" className={styles.dropdownItem}>The Webflow Way</Link>
                      </div>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Discover</h4>
                        <Link href="#" className={styles.dropdownItem}>Customer stories</Link>
                        <Link href="#" className={styles.dropdownItem}>Community</Link>
                        <Link href="#" className={styles.dropdownItem}>Partner with Webflow</Link>
                        <Link href="#" className={styles.dropdownItem}>AEO</Link>
                      </div>
                      <div className={styles.dropdownSection}>
                        <h4 className={styles.dropdownHeading}>Get help</h4>
                        <Link href="#" className={styles.dropdownItem}>Support</Link>
                        <Link href="#" className={styles.dropdownItem}>Forum</Link>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              <li className={styles.navItem}>
                <Link href="#" className={styles.navLink}>Enterprise</Link>
              </li>
              <li className={styles.navItem}>
                <Link href="#" className={styles.navLink}>Pricing</Link>
              </li>
            </ul>
          </div>
          <div className={styles.navRight}>
            <Link href="#" className={`${styles.btn} ${styles.btnText}`}>Log in</Link>
            <Link href="#" className={`${styles.btn} ${styles.btnSecondary}`}>Contact Sales</Link>
            <Link href="#" className={`${styles.btn} ${styles.btnPrimary}`}>Get started</Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

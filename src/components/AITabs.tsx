'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './AITabs.module.css';

const tabs = [
  {
    id: 'build',
    label: 'Build',
    content: 'Build a new site from the ground up — including its entire design system — modify its structure and design with ease, and generate code to power dynamic web experiences.'
  },
  {
    id: 'manage',
    label: 'Manage',
    content: 'Manage the content of your site with the ability to generate copy and CMS collection items individually or in bulk to drive traffic and engagement.'
  },
  {
    id: 'optimize',
    label: 'Optimize',
    content: 'Optimize your site for all audiences by auditing and improving SEO and AEO — and continually testing and improving your site based on CRO best practices.'
  }
];

export default function AITabs() {
  const [activeTab, setActiveTab] = useState('build');

  return (
    <section className={styles.aiTabs}>
      <div className={styles.container}>
        <h2 className={styles.title}>Go from idea to impact faster with AI</h2>
        <p className={styles.subtitle}>
          Create more space for creativity, collaboration, and higher-impact work by streamlining workflows, bringing dynamic web experiences to life, and optimizing web performance for humans and machines.
        </p>

        <div className={styles.cta}>
          <Link href="#" className={styles.ctaButton}>
            Discover Webflow AI
          </Link>
        </div>

        <div className={styles.tabsWrapper}>
          <div className={styles.tabButtons}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`${styles.tabButton} ${activeTab === tab.id ? styles.active : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.tabContent}>
            {tabs.map((tab) => (
              activeTab === tab.id && (
                <div key={tab.id} className={styles.tabPanel}>
                  <p>{tab.content}</p>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

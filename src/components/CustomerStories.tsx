import Link from 'next/link';
import styles from './CustomerStories.module.css';

const testimonials = [
  {
    stat: '20%',
    description: 'Increase in site-wide conversion',
    quote: 'With Webflow, we\'ve significantly improved organic traffic, SEO, and conversions. From my perspective as CMO, that\'s a huge win because our brand is reaching more people.',
    author: 'Elizabeth Walton Egan',
    title: 'CMO',
    company: 'Lattice',
    link: '#'
  },
  {
    stat: '$6M',
    description: 'in cost savings annually',
    quote: 'We\'re saving upwards of $6 million a year with Webflow, and we\'ve reinvested those savings in other areas like website optimization and localization… that\'s been really powerful.',
    author: 'Malcolm Greene',
    title: 'Chief Information Officer',
    company: 'OrangeTheory Fitness',
    link: '#'
  },
  {
    stat: '98%',
    description: 'Increase in speed to market',
    quote: 'With Webflow Enterprise, we\'re able to move with trust and confidence that things will get done quickly without compromising our brand or draining resources.',
    author: 'Cat Origitano',
    title: 'VP of Product & Portfolio Marketing',
    link: '#'
  },
  {
    stat: '56%',
    description: 'Increase in form fills',
    quote: 'Webflow empowers us to do what we do best as marketers, designers, and content creators: It strips away the technical complexity and unleashes us to be creative, try new things, and iterate quickly.',
    author: 'Kokko Tso',
    title: 'VP Digital Marketing',
    link: '#'
  },
  {
    stat: '1,170%',
    description: 'increase in traffic YoY',
    quote: 'Webflow doesn\'t just allow you to work faster and easier, but differently. Speed is huge, but once you get engineers, designers, and copywriters to really enjoy working together, that\'s something different.',
    author: 'Carla Weis',
    title: 'VP, Brand & Creative',
    link: '#'
  },
  {
    stat: '44%',
    description: 'Faster project timelines',
    quote: 'Webflow allows our customers to focus their marketing dollars on customer experience, business strategy, and marketing services — rather than technical debt and development.',
    author: 'Liz Spranzani',
    title: 'Chief Technology Officer',
    link: '#'
  }
];

export default function CustomerStories() {
  return (
    <section className={styles.customerStories}>
      <div className={styles.container}>
        <h2 className={styles.title}>300,000 brands move the needle with Webflow</h2>

        <div className={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className={styles.card}>
              <Link href={testimonial.link} className={styles.cardLink}>
                <div className={styles.cardHeader}>
                  <span className={styles.readStory}>Read customer story</span>
                </div>
                <div className={styles.stat}>
                  <div className={styles.statNumber}>{testimonial.stat}</div>
                  <p className={styles.statDescription}>{testimonial.description}</p>
                </div>
                <blockquote className={styles.quote}>
                  "{testimonial.quote}"
                </blockquote>
                <div className={styles.author}>
                  <div className={styles.authorName}>{testimonial.author}</div>
                  <div className={styles.authorTitle}>{testimonial.title}</div>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <p className={styles.ctaText}>Talk to us about how Webflow can unlock impact for your team.</p>
        </div>
      </div>
    </section>
  );
}

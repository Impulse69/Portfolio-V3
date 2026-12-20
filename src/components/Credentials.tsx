import { ArrowUpRight, Plus } from 'lucide-react';
import { courseCertificates, credentialFile } from '@/lib/credentials';
import CredentialsGallery from './CredentialsGallery';
import styles from './Credentials.module.css';

export default function Credentials() {
  return (
    <section id="credentials" className={`section shell ${styles.section}`} aria-labelledby="credentials-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="section-number">04</span> CONTINUING TO LEARN</p>
          <h2 id="credentials-title">Curiosity, backed<br />by <em>practice.</em></h2>
        </div>
        <p className="section-note">Cloud certification and applied AI learning, alongside the hands-on work. Credentials from Amazon Web Services and Google.</p>
      </div>
      <CredentialsGallery />
      <details className={styles.courses}>
        <summary><span>Inside the learning<span className={styles.count}>6 course certificates</span></span><Plus size={20} aria-hidden="true" /></summary>
        <p className={styles.courseNote}>Individual course completions from the Google AI programme.</p>
        <ul>
          {courseCertificates.map((course) => (
            <li key={course.slug}>
              <a href={credentialFile(course.slug)} target="_blank" rel="noopener noreferrer" aria-label={`View ${course.title} certificate PDF (opens in a new tab)`}>
                <span><span className={styles.courseProvider}>GOOGLE / COURSERA</span><span className={styles.courseTitle}>{course.title}</span></span>
                <span className={styles.courseLink}>PDF <ArrowUpRight size={16} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

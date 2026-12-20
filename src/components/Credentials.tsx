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
    </section>
  );
}

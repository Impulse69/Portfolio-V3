'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeftRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { awsCertification, awsRestart, courseCertificates, credentialFile, programmes } from '@/lib/credentials';
import styles from './Credentials.module.css';

type Credential = {
  title: string;
  provider: string;
  category: string;
  description: string;
  date: string;
  dateLabel: string;
  detail: string;
  artwork: string;
  width: number;
  height: number;
  verification?: string;
  pdf?: string;
  badge?: boolean;
};

const credentials: Credential[] = [
  {
    ...awsCertification,
    provider: 'Amazon Web Services',
    category: 'Foundational certification',
    description: 'A verified foundation in the AWS Cloud: its core services, cloud concepts, security and business value.',
    date: awsCertification.issued,
    dateLabel: 'Issued 14 October 2026',
    detail: 'Valid until 14 October 2029',
    artwork: '/images/credentials/aws-cloud-practitioner.png',
    width: 680,
    height: 680,
    badge: true,
  },
  {
    ...awsRestart,
    provider: 'Amazon Web Services',
    category: 'Programme graduate',
    description: 'Completed the AWS re/Start programme: cloud skills development through hands-on labs, real-world scenarios and coursework.',
    date: awsRestart.issued,
    dateLabel: 'Issued 26 October 2026',
    detail: 'Programme completion',
    artwork: '/images/credentials/aws-restart-graduate.png',
    width: 680,
    height: 680,
    badge: true,
  },
  ...programmes.map((programme) => ({
    ...programme,
    provider: 'Google / Coursera',
    dateLabel: 'Completed ' + programme.dateLabel,
    detail: programme.scope,
    artwork: '/images/credentials/' + programme.slug + '.webp',
    width: 1000,
    height: 773,
    pdf: credentialFile(programme.slug),
  })),
];

const formatDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const courses: Credential[] = courseCertificates.map((course) => ({
  ...course,
  provider: 'Google / Coursera',
  category: 'Course certificate',
  description: 'Individual course completion from the Google AI programme.',
  dateLabel: 'Completed ' + formatDate.format(new Date(course.date)),
  detail: 'Google AI',
  artwork: '/images/credentials/' + course.slug + '.jpg',
  width: 1200,
  height: ['ai-fundamentals', 'ai-for-brainstorming-and-planning'].includes(course.slug) ? 928 : 629,
  pdf: credentialFile(course.slug),
}));

export default function CredentialsGallery() {
  const [selected, setSelected] = useState<Credential | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const frame = dialog.current;
    if (selected && frame && !frame.open) frame.showModal();
  }, [selected]);

  function renderRow(items: Credential[], label: string, hintId: string | undefined, className: string) {
    return (
      <>
      {hintId && <p className={styles.swipeHint} id={hintId}>
        <ArrowLeftRight size={15} aria-hidden="true" /> Swipe to browse <span>{items.length} cards</span>
      </p>}
      <ul className={className} aria-label={label} aria-describedby={hintId}>
        {items.map((item, index) => (
          <li key={item.title}>
            <button
              type="button"
              className={item.badge ? styles.darkCard : styles.card}
              aria-haspopup="dialog"
              aria-label={'View credential: ' + item.title}
              onClick={(event) => {
                opener.current = event.currentTarget;
                setSelected(item);
              }}
            >
              <span className={styles.artwork}>
                <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <Image src={item.artwork} alt="" width={item.width} height={item.height} sizes="(max-width: 800px) 55vw, 18vw" />
              </span>
              <span className={styles.cardCopy}>
                <span className={styles.provider}>{item.provider}</span>
                <span className={styles.cardTitle}>{item.title}</span>
                <span className={styles.cardFooter}>View credential <Maximize2 size={15} aria-hidden="true" /></span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      </>
    );
  }

  return (
    <>
      {renderRow(credentials, 'Featured credentials', 'credentials-swipe-hint', styles.gallery)}
      <div className={styles.courseSection}>
        <div className={styles.courseHeading}>
          <h3>Course certificates</h3>
          <p>Individual course completions from the Google AI programme.</p>
        </div>
        {renderRow(courses, 'Course certificates', undefined, styles.gallery + ' ' + styles.courseGallery)}
      </div>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="credential-dialog-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => {
          setSelected(null);
          opener.current?.focus({ preventScroll: true });
        }}
      >
        {selected && (
          <div className={styles.glass}>
            <header className={styles.dialogHeader}>
              <div>
                <p>{selected.provider} / {selected.category}</p>
                <h3 id="credential-dialog-title">{selected.title}</h3>
              </div>
              <button type="button" className={styles.close} aria-label="Close credential preview" onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
            </header>
            <figure className={selected.badge ? styles.badgeFrame : styles.imageFrame}>
              <Image src={selected.artwork} alt={selected.title + (selected.badge ? ' badge' : ' certificate awarded to Isaac Asamoah')} width={selected.width} height={selected.height} sizes="(max-width: 800px) 90vw, 700px" />
            </figure>
            <div className={styles.dialogDetails}>
              <p>{selected.description}</p>
              <div className={styles.dialogMeta}><time dateTime={selected.date}>{selected.dateLabel}</time><span>{selected.detail}</span></div>
              <div className={styles.dialogActions}>
                {selected.verification && <a href={selected.verification} target="_blank" rel="noopener noreferrer">Verify on {selected.badge ? 'Credly' : 'Coursera'} <ArrowUpRight size={16} aria-hidden="true" /></a>}
                {selected.pdf && <a href={selected.pdf} target="_blank" rel="noopener noreferrer">Open certificate PDF <ArrowUpRight size={16} aria-hidden="true" /></a>}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

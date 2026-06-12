import { useEffect, useRef, useState } from 'react';
import styles from './ContactMe.module.scss';
import { FiArrowUpRight } from 'react-icons/fi';
import SectionHead from '../SectionHead/SectionHead';
import { gsap, useGSAP, MOTION_OK } from '../../lib/gsap';
import { profile, mailtoUrl } from '../../data/profile';

const SENT_KEY = 'contactMessageSent';

const ContactMe = () => {
  const scope = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(SENT_KEY) === 'true') setSent(true);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-contact-fade]', {
          autoAlpha: 0,
          y: 26,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: { trigger: scope.current, start: 'top 75%' },
        });
      });
    },
    { scope }
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = mailtoUrl;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    setSending(true);
    setError(false);
    try {
      const res = await fetch(import.meta.env.VITE_FORM_SPREE_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(formRef.current),
      });
      if (res.ok) {
        setSent(true);
        localStorage.setItem(SENT_KEY, 'true');
        formRef.current.reset();
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    }
    setSending(false);
  };

  return (
    <section className={styles.contact} ref={scope}>
      <SectionHead index="05" kicker="Get in touch" title={"Let's build\nsomething"} />

      <div className={styles.body}>
        <div className={styles.left}>
          <p className={styles.pitch} data-contact-fade>
            Have a role, a project, or just want to talk shop — my inbox is open.
          </p>

          <button className={styles.emailLine} onClick={copyEmail} data-contact-fade>
            <span className={styles.emailText}>{copied ? 'copied to clipboard' : profile.email}</span>
            <span className={styles.emailHint}>{copied ? '✓' : '( click to copy )'}</span>
          </button>

          <div className={styles.socials} data-contact-fade>
            {profile.socials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                {social.platform}
                <FiArrowUpRight aria-hidden />
              </a>
            ))}
          </div>
        </div>

        {sent ? (
          <div className={styles.sentState} data-contact-fade>
            <p className={styles.sentTitle}>Message sent.</p>
            <p className={styles.sentSub}>I'll reply soon — or drop another line.</p>
            <button
              className={styles.submit}
              onClick={() => {
                setSent(false);
                localStorage.removeItem(SENT_KEY);
              }}
            >
              Send another
            </button>
          </div>
        ) : (
          <form ref={formRef} className={styles.form} onSubmit={handleSubmit} data-contact-fade>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Name</span>
              <input name="name" type="text" required autoComplete="name" />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Email</span>
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Message</span>
              <textarea name="message" rows={4} required />
            </label>
            <button className={styles.submit} type="submit" disabled={sending} data-magnetic>
              {sending ? 'Sending…' : 'Send message'}
            </button>
            {error && (
              <p className={styles.error} role="alert">
                Something broke — email me directly instead.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};

export default ContactMe;

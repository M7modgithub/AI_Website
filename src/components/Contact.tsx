import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useLocalTime } from '../hooks/useLocalTime';
import { Sparkle } from './Sparkle';

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // The clipboard API can be blocked in insecure or embedded contexts.
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const success = document.execCommand('copy');
    document.body.removeChild(area);
    return success;
  } catch {
    return false;
  }
}

type CopyState = 'idle' | 'copied' | 'failed';

export function Contact() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const timer = useRef<number | null>(null);
  const time = useLocalTime(profile.timeZone);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    const success = await copyText(profile.email);
    setCopyState(success ? 'copied' : 'failed');
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyState('idle'), 2800);
  };

  const toastMessage =
    copyState === 'copied'
      ? 'Email copied to clipboard'
      : copyState === 'failed'
        ? `Couldn’t copy — email is ${profile.email}`
        : '';

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__card" data-reveal="scale">
        <Sparkle className="contact__spark" />
        <div className="contact__glow" aria-hidden="true" />

        <div className="contact__inner">
          <div className="contact__top">
            <p className="contact__kicker">
              <span>04</span> Let’s work together
            </p>
            <p className="contact__status">
              <span className="contact__status-dot" aria-hidden="true" />
              {profile.booking}
            </p>
          </div>

          <h2 className="contact__title" id="contact-title">
            Have a wild idea?
            <br />
            Let’s make it <em>real.</em>
          </h2>

          <div className="contact__row">
            <p className="contact__copy">
              Whether you have a napkin sketch or a half-built product, I’d love to hear about it.{' '}
              <strong>Tell me what you’re making</strong> — I usually reply within 48 hours.
            </p>

            <div className="contact__actions">
              <a className="btn btn--dark" href={`mailto:${profile.email}`}>
                <Mail size={17} strokeWidth={2.1} />
                {profile.email}
                <ArrowUpRight className="icon-diag" size={16} strokeWidth={2.2} />
              </a>
              <button
                type="button"
                className="btn btn--dark-outline"
                onClick={handleCopy}
                aria-label={`Copy email address ${profile.email}`}
              >
                {copyState === 'copied' ? (
                  <Check size={17} strokeWidth={2.4} />
                ) : (
                  <Copy size={16} strokeWidth={2.1} />
                )}
                {copyState === 'copied'
                  ? 'Copied!'
                  : copyState === 'failed'
                    ? 'Press to retry'
                    : 'Copy email'}
              </button>
            </div>
          </div>

          <div className="contact__meta">
            <span>Lisbon, Portugal — {time}</span>
            <span>Remote-friendly, worldwide</span>
            <span>Usually replies in 48h</span>
          </div>
        </div>
      </div>

      <div className={`toast${copyState !== 'idle' ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {copyState !== 'idle' && (
          <>
            <span className="toast__icon" aria-hidden="true">
              {copyState === 'copied' ? (
                <Check size={13} strokeWidth={3} />
              ) : (
                <Copy size={13} strokeWidth={2.4} />
              )}
            </span>
            <span>{toastMessage}</span>
          </>
        )}
      </div>
    </section>
  );
}

import React, { useRef, useState } from 'react';

// Messages are delivered by FormSubmit (https://formsubmit.co) - a free form-to-email service
// that needs no account or API keys, so the page works on a static GitHub Pages site. The very
// first message sent triggers a one-time activation email to this address; click the link in it
// and every message after that is delivered normally.
const CONTACT_EMAIL = 'insomnium-eye@live.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

// Simple bot checks: a visible "I am not a robot" checkbox, a hidden honeypot field real people
// never fill in, and a minimum time on the page before sending (bots tend to submit instantly).
const MIN_SECONDS_BEFORE_SEND = 3;

const checkboxRowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    border: '1px solid #666',
    borderRadius: '6px',
    background: 'rgba(0, 0, 0, 0.4)',
    width: 'fit-content',
    cursor: 'pointer',
    userSelect: 'none',
};

function Contact() {
    const formRef = useRef(null);
    const loadedAt = useRef(Date.now());
    const [notRobot, setNotRobot] = useState(false);
    const [checking, setChecking] = useState(false);
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error
    const [errorMessage, setErrorMessage] = useState('');

    const toggleNotRobot = () => {
        if (checking || status === 'sending') return;
        if (notRobot) {
            setNotRobot(false);
            return;
        }
        // A short "verifying" beat, like the real thing.
        setChecking(true);
        setTimeout(() => {
            setChecking(false);
            setNotRobot(true);
        }, 600);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData(formRef.current);

        if (!notRobot) {
            setStatus('error');
            setErrorMessage('Please confirm you are not a robot.');
            return;
        }
        // Honeypot filled in, or sent impossibly fast: quietly pretend it worked.
        if (data.get('_honey') || (Date.now() - loadedAt.current) / 1000 < MIN_SECONDS_BEFORE_SEND) {
            setStatus('sent');
            return;
        }

        setStatus('sending');
        setErrorMessage('');
        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    email: data.get('email'),
                    _replyto: data.get('email'),
                    _subject: `[Insomnium-Eye contact] ${data.get('subject')}`,
                    subject: data.get('subject'),
                    message: data.get('message'),
                    _template: 'table',
                    _captcha: 'false', // our own check above replaces FormSubmit's redirect captcha
                }),
            });
            const result = await response.json().catch(() => ({}));
            if (!response.ok || result.success === false || result.success === 'false') {
                throw new Error(result.message || 'The message could not be sent.');
            }
            setStatus('sent');
            formRef.current.reset();
            setNotRobot(false);
        } catch (err) {
            setStatus('error');
            setErrorMessage(`${err.message} Please try again, or email us directly at ${CONTACT_EMAIL}.`);
        }
    };

    if (status === 'sent') {
        return (
            <div>
                <h1>Contact Us</h1>
                <p>Thanks! Your message has been sent - we'll get back to you soon.</p>
                <button type="button" onClick={() => { loadedAt.current = Date.now(); setStatus('idle'); }}>
                    Send another message
                </button>
            </div>
        );
    }

    return (
        <div>
            <h1>Contact Us</h1>
            <form ref={formRef} onSubmit={handleSubmit}>
                <label htmlFor="user_email">Your Email:</label>
                <input type="email" id="user_email" name="email" required />
                <label htmlFor="subject">Title/Subject:</label>
                <input type="text" id="subject" name="subject" required />
                <label htmlFor="message">Message:</label>
                <textarea id="message" name="message" required></textarea>

                {/* Honeypot: hidden from people, tempting to bots. */}
                <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                />

                <div
                    role="checkbox"
                    aria-checked={notRobot}
                    tabIndex={0}
                    onClick={toggleNotRobot}
                    onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggleNotRobot(); } }}
                    style={checkboxRowStyle}
                >
                    <span
                        style={{
                            width: '24px', height: '24px', borderRadius: '4px', border: '2px solid #bbb',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            background: notRobot ? '#2e7d32' : 'transparent', color: '#fff', fontWeight: 'bold',
                        }}
                    >
                        {checking ? '…' : notRobot ? '✓' : ''}
                    </span>
                    <span>I am not a robot</span>
                </div>

                {status === 'error' && <p style={{ color: '#ff8080', margin: 0 }}>{errorMessage}</p>}

                <button
                    type="submit"
                    disabled={status === 'sending' || !notRobot}
                    title={!notRobot ? 'Please confirm you are not a robot' : ''}
                >
                    {status === 'sending' ? 'Sending...' : 'Send'}
                </button>
            </form>
        </div>
    );
}

export default Contact;

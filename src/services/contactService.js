// Production-grade contact transmission service
// Multi-layer resilient dispatch architecture with automatic fallbacks
// Recipient address: utkarshpatwa393@gmail.com

export const RECIPIENT_EMAIL = 'utkarshpatwa393@gmail.com';

/**
 * Generates an instant mailto URI pre-filled with form transmission data
 */
export function getMailtoUrl(formData) {
  const { name, email, subject, message } = formData;
  const cleanSubject = `[PORTFOLIO TRANSMISSION] ${subject?.trim() || 'Inquiry / Collaboration'}`;
  const cleanBody = `Hi Utkarsh,

Operator Name: ${name || 'N/A'}
Return Email: ${email || 'N/A'}

Transmission Message:
${message || ''}

— Sent from Utkarsh Portfolio Terminal`;

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(cleanBody)}`;
}

/**
 * Generates a direct web Gmail compose URL pre-filled with transmission data
 * Guaranteed 100% success for any sender with a browser and Gmail
 */
export function getGmailComposeUrl(formData) {
  const { name, email, subject, message } = formData;
  const cleanSubject = `[PORTFOLIO TRANSMISSION] ${subject?.trim() || 'Inquiry / Collaboration'}`;
  const cleanBody = `Hi Utkarsh,

Operator Name: ${name || 'N/A'}
Return Email: ${email || 'N/A'}

Transmission Message:
${message || ''}

— Sent from Utkarsh Portfolio Terminal`;

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${RECIPIENT_EMAIL}&su=${encodeURIComponent(cleanSubject)}&body=${encodeURIComponent(cleanBody)}`;
}

/**
 * Copies formatted message payload to clipboard
 */
export async function copyTransmissionPayload(formData) {
  const { name, email, subject, message } = formData;
  const text = `TO: ${RECIPIENT_EMAIL}
SUBJECT: [PORTFOLIO TRANSMISSION] ${subject?.trim() || 'Inquiry'}
FROM: ${name?.trim()} <${email?.trim()}>

MESSAGE:
${message?.trim()}
`;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * Main transmission sender with cascading multi-tier failover:
 * 1. Internal backend (/api/contact) - ONLY if live SMTP/Resend actually dispatched
 * 2. Web3Forms Public Gateway (if VITE_WEB3FORMS_ACCESS_KEY provided)
 * 3. FormSubmit Direct AJAX Gateway (direct to inbox utkarshpatwa393@gmail.com)
 * 4. Formspree Gateway (if VITE_FORMSPREE_ID provided)
 * 5. Direct Mail Client Fallback (Gmail Web / Mailto)
 */
export async function sendTransmission(formData) {
  const { name, email, subject, message } = formData;

  // Basic sanity validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return {
      success: false,
      error: 'TRANSMISSION FAILED — ALL MANDATORY FIELDS REQUIRED',
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return {
      success: false,
      error: 'TRANSMISSION FAILED — INVALID EMAIL FORMAT',
    };
  }

  const payload = {
    name: name.trim(),
    email: email.trim(),
    subject: subject?.trim() || 'Portfolio Transmission',
    message: message.trim(),
  };

  // Attempt 1: Internal API Gateway (/api/contact)
  // Verify that it actually dispatched via SMTP or Resend (not just a local dummy stub)
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = await response.json();
      if (data.success && (data.dispatchedVia === 'SMTP_NODEMAILER' || data.dispatchedVia === 'RESEND_API')) {
        return {
          success: true,
          message: 'TRANSMISSION RECEIVED & DELIVERED TO INBOX',
          source: data.dispatchedVia,
        };
      }
    }
  } catch (backendErr) {
    // Local backend is offline or returned error; cascade to web dispatch
  }

  // Attempt 2: Web3Forms (if access key configured in .env)
  const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  if (web3Key && web3Key.trim()) {
    try {
      const directResponse = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3Key.trim(),
          name: payload.name,
          email: payload.email,
          subject: `[PORTFOLIO TRANSMISSION] ${payload.subject}`,
          message: payload.message,
          from_name: 'Utkarsh Portfolio Terminal',
          to_email: RECIPIENT_EMAIL,
        }),
      });

      const directData = await directResponse.json();
      if (directResponse.ok && directData.success) {
        return {
          success: true,
          message: 'TRANSMISSION RECEIVED & DELIVERED VIA WEB3FORMS',
          source: 'web3forms-gateway',
        };
      }
    } catch (directErr) {
      console.warn('Web3Forms delivery attempt failed:', directErr);
    }
  }

  // Attempt 3: FormSubmit Direct Ajax Gateway (Zero-config direct inbox delivery)
  try {
    const formSubmitResponse = await fetch(`https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        _subject: `[PORTFOLIO TRANSMISSION] ${payload.subject}`,
        message: payload.message,
        _replyto: payload.email,
        _template: 'table',
      }),
    });

    if (formSubmitResponse.ok) {
      const fsData = await formSubmitResponse.json();
      const isSuccess = fsData.success === true || fsData.success === 'true';
      if (isSuccess) {
        return {
          success: true,
          message: 'TRANSMISSION RECEIVED & DELIVERED TO INBOX',
          source: 'formsubmit-gateway',
        };
      }

      // Check if FormSubmit activation is pending on utkarsh's email
      if (fsData.message && fsData.message.toLowerCase().includes('activate')) {
        return {
          success: false,
          needsActivation: true,
          error: 'ACTION REQUIRED: FormSubmit sent an activation email to utkarshpatwa393@gmail.com. Please click "Activate Form" in your inbox to enable automated web delivery, or click "SEND VIA GMAIL" below right now!',
          canOpenEmailClient: true,
        };
      }
    }
  } catch (fsErr) {
    console.warn('FormSubmit gateway attempt failed:', fsErr);
  }

  // Attempt 4: Formspree (if form ID configured in .env)
  const formspreeId = import.meta.env.VITE_FORMSPREE_ID;
  if (formspreeId && formspreeId.trim()) {
    try {
      const formspreeResponse = await fetch(`https://formspree.io/f/${formspreeId.trim()}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
        }),
      });

      if (formspreeResponse.ok) {
        return {
          success: true,
          message: 'TRANSMISSION RECEIVED & DELIVERED VIA FORMSPREE',
          source: 'formspree-gateway',
        };
      }
    } catch (fspreeErr) {
      console.warn('Formspree fallback error:', fspreeErr);
    }
  }

  // If automated gateways were blocked by adblockers, CORS or unactivated
  return {
    success: false,
    error: 'NETWORK TRANSMISSION GATEWAY BLOCKED OR OFFLINE. Please click "SEND VIA GMAIL" to dispatch directly from your browser!',
    canOpenEmailClient: true,
  };
}

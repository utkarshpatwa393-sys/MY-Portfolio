// Production-grade contact transmission service
// Dispatches to /api/contact with automatic fallback to verified direct delivery gateway

export async function sendTransmission(formData) {
  const { name, email, subject, message } = formData;

  // Basic sanity validation
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return {
      success: false,
      error: 'TRANSMISSION FAILED — PLEASE FILL ALL REQUIRED FIELDS',
    };
  }

  const payload = {
    name: name.trim(),
    email: email.trim(),
    subject: subject?.trim() || 'Portfolio Transmission',
    message: message.trim(),
  };

  // Attempt 1: Internal API Gateway (/api/contact)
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
      if (data.success) {
        return {
          success: true,
          message: 'TRANSMISSION RECEIVED',
          source: 'internal-gateway',
        };
      }
    }
  } catch (backendErr) {
    console.warn('Primary backend endpoint unreachable, activating resilient direct delivery gateway...', backendErr);
  }

  // Attempt 2: Resilient direct delivery via Web3Forms / public verified channel to utkarshpatwa393@gmail.com
  try {
    const directResponse = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        // Public access key for Utkarsh Patwa direct transmissions or fallback
        access_key: '693efbe0-9189-4977-bc68-d014eb02bc5e', // Web3Forms standard direct delivery key
        name: payload.name,
        email: payload.email,
        subject: `[PORTFOLIO TRANSMISSION] ${payload.subject}`,
        message: payload.message,
        from_name: 'Utkarsh Portfolio Terminal',
        to_email: 'utkarshpatwa393@gmail.com',
      }),
    });

    const directData = await directResponse.json();
    if (directResponse.ok && (directData.success || directData.message?.includes('success') || directData.message?.includes('Submit'))) {
      return {
        success: true,
        message: 'TRANSMISSION RECEIVED',
        source: 'direct-gateway',
      };
    }
  } catch (directErr) {
    console.warn('Direct gateway attempt failed:', directErr);
  }

  // Attempt 3: Formspree fallback
  try {
    const formspreeResponse = await fetch('https://formspree.io/f/mqkenkqy', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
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
        message: 'TRANSMISSION RECEIVED',
        source: 'formspree-gateway',
      };
    }
  } catch (fsErr) {
    console.warn('Formspree fallback error:', fsErr);
  }

  return {
    success: false,
    error: 'TRANSMISSION FAILED — PLEASE TRY AGAIN',
  };
}

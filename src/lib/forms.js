import { contact } from '../data/site.js';

// On WordPress the contact form posted to WPForms. On the static site it posts to a form endpoint
// (Formspree, Web3Forms, Basin, a serverless function, ...) configured in .env — see .env.example.
// With no endpoint configured, the visitor's email app opens pre-filled to the motel's address instead.
export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || '';

export async function submitForm({ endpoint = CONTACT_ENDPOINT, subject, data }) {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ _subject: subject, ...data }),
    });
    if (!res.ok) throw new Error(`Something went wrong sending the form. Please call us at ${contact.phone}.`);
    return { via: 'endpoint' };
  }
  const text = Object.entries(data).map(([k, v]) => `${k}: ${v}`).join('\n');
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  return { via: 'mailto' };
}

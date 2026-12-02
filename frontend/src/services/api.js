import { FirebaseService } from './firebase.js';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

export async function submitContactForm(payload) {
  // Try FastAPI backend first, then Firestore fallback
  try {
    const res = await fetch(`${API_BASE}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // FastAPI offline — try Firestore if configured
  }

  if (FirebaseService.isConfigured) {
    await FirebaseService.submitContactToFirestore(payload);
    return { status: 'saved_firestore', message: 'Recorded in Cloud Firestore.' };
  }

  // Offline local queue fallback
  const existing = JSON.parse(localStorage.getItem('animofolio_contact_queue') || '[]');
  existing.push({ ...payload, submittedAt: new Date().toISOString() });
  localStorage.setItem('animofolio_contact_queue', JSON.stringify(existing));
  return { status: 'queued_local', message: 'Validated & recorded locally (connect FastAPI or Firebase for cloud sync).' };
}

export async function fetchBackendHealth() {
  try {
    const res = await fetch(`${API_BASE}/health`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

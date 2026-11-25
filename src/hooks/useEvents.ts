import { useState, useEffect } from 'react';
import { eventsSnapshot } from '../data/eventsSnapshot';
import type { Event } from '../types';

const API_URL = 'https://sdc-website-u0qe.onrender.com/events';

export function useEvents() {
  const [events, setEvents] = useState<Event[]>(eventsSnapshot);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // SWR: snapshot already shown, fetch live in background
    setLoading(true);
    fetch(API_URL)
      .then(r => {
        if (!r.ok) throw new Error('API error');
        return r.json();
      })
      .then((data: Event[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setEvents(data);
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = events
    .filter(e => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const past = events
    .filter(e => new Date(e.date) < today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return { events, upcoming, past, loading, error };
}

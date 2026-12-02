import { useEffect, useState } from 'react';
import { eventsSnapshot } from '../data/eventsSnapshot';
import { getEventTimestamp, TODAY_START } from '../utils/dates';
import type { Event } from '../types';

const API_URL = 'https://sdc-website-u0qe.onrender.com/events';

let cachedEvents: Event[] | null = null;
let pendingRequest: Promise<Event[] | null> | null = null;

/** All sections share one request so the hero count and event grid cannot diverge. */
function loadEvents() {
  if (cachedEvents) return Promise.resolve(cachedEvents);
  if (pendingRequest) return pendingRequest;

  pendingRequest = fetch(API_URL)
    .then(response => {
      if (!response.ok) throw new Error('API error');
      return response.json();
    })
    .then((data: Event[]) => {
      if (!Array.isArray(data) || data.length === 0) return null;
      cachedEvents = data;
      return data;
    })
    .catch(() => null)
    .finally(() => {
      pendingRequest = null;
    });

  return pendingRequest;
}

export function useEvents() {
  const [events, setEvents] = useState<Event[]>(cachedEvents ?? eventsSnapshot);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    loadEvents().then(data => {
      if (cancelled) return;
      if (data) {
        setEvents(data);
      } else if (!cachedEvents) {
        setError(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const dated = events.map(event => ({ event, timestamp: getEventTimestamp(event.date) }));
  const upcoming = dated
    .filter(({ timestamp }) => timestamp >= TODAY_START)
    .sort((a, b) => a.timestamp - b.timestamp)
    .map(({ event }) => event);
  const past = dated
    .filter(({ timestamp }) => timestamp < TODAY_START)
    .sort((a, b) => b.timestamp - a.timestamp)
    .map(({ event }) => event);

  return { events, upcoming, past, error };
}

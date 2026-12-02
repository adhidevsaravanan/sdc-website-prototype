import { useEffect, useState } from 'react';
import { membersSnapshot } from '../data/membersSnapshot';
import type { Member } from '../types';

const API_BASE = 'https://sdc-website-u0qe.onrender.com/members';

const cache: Record<string, Member[]> = {};
const pending: Partial<Record<string, Promise<Member[] | null>>> = {};

function loadYear(year: string) {
  if (cache[year]) return Promise.resolve(cache[year]);
  if (pending[year]) return pending[year];

  pending[year] = fetch(`${API_BASE}?academicYear=${encodeURIComponent(year)}`)
    .then(response => {
      if (!response.ok) throw new Error('API error');
      return response.json();
    })
    .then((data: Member[]) => {
      if (!Array.isArray(data)) return null;
      cache[year] = data;
      return data;
    })
    .catch(() => null)
    .finally(() => {
      delete pending[year];
    });

  return pending[year];
}

export function useMembers(academicYear = '2025-2026') {
  const [members, setMembers] = useState<Member[]>(() =>
    membersSnapshot.filter(member => member.academicYear === academicYear),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      // Defer state updates so a cache hit cannot cascade synchronously from the effect.
      await Promise.resolve();
      if (cancelled) return;

      if (cache[academicYear]) {
        setMembers(cache[academicYear]);
        setError(false);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(false);
      const data = await loadYear(academicYear);
      if (cancelled) return;

      setMembers(data ?? membersSnapshot.filter(member => member.academicYear === academicYear));
      setError(!data);
      setLoading(false);
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [academicYear, reloadKey]);

  const roleOrder = [
    'Chief Architect',
    'Executive Director',
    'Lead Developer',
    'Lead Designer',
    'Events Lead',
    'Community Lead',
  ];
  const sorted = [...members].sort((a, b) => {
    const ai = roleOrder.indexOf(a.role);
    const bi = roleOrder.indexOf(b.role);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  return {
    members: sorted,
    loading,
    error,
    retry: () => setReloadKey(key => key + 1),
  };
}

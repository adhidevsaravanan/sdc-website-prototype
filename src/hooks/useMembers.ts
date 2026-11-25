import { useState, useEffect, useCallback } from 'react';
import { membersSnapshot } from '../data/membersSnapshot';
import type { Member } from '../types';

const API_BASE = 'https://sdc-website-u0qe.onrender.com/members';

const cache: Record<string, Member[]> = {};

export function useMembers(academicYear = '2025-2026') {
  const [members, setMembers] = useState<Member[]>(
    membersSnapshot.filter(m => m.academicYear === academicYear)
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchYear = useCallback(async (year: string) => {
    if (cache[year]) {
      setMembers(cache[year]);
      return;
    }
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE}?academicYear=${year}`);
      if (!r.ok) throw new Error('API error');
      const data: Member[] = await r.json();
      if (Array.isArray(data) && data.length > 0) {
        cache[year] = data;
        setMembers(data);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchYear(academicYear);
  }, [academicYear, fetchYear]);

  const roleOrder = ['Chief Architect', 'Executive Director', 'Lead Developer', 'Lead Designer', 'Events Lead', 'Community Lead'];
  const sorted = [...members].sort((a, b) => {
    const ai = roleOrder.indexOf(a.role);
    const bi = roleOrder.indexOf(b.role);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });

  return { members: sorted, loading, error, refetch: fetchYear };
}

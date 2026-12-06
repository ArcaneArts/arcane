import { useEffect, useState } from 'react';
import { Button, Skeleton } from '@arcanearts/react';

export type Settings = { delay: 'short' | 'long' };
export default function Example({ delay }: Settings) {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const timer = window.setTimeout(() => setLoading(false), delay === 'short' ? 1600 : 4000);
    return () => window.clearTimeout(timer);
  }, [loading, delay]);
  return <div className="proof-specimen">
    <div aria-busy={loading} className="skeleton-proof">
      {loading ? <Skeleton className="proof-plate" /> : <img className="proof-plate" src="./tome-registration.svg" alt="Three print registration marks" />}
      <div className="proof-name">{loading ? <Skeleton width="8rem" /> : <strong>Registration plate</strong>}</div>
      <div className="proof-meta">{loading ? <Skeleton width="5rem" /> : 'Blue separation'}</div>
    </div>
    <span role="status" className="sr-only">{loading ? 'Loading proof' : 'Proof ready'}</span>
    <Button label="Reload proof" variant="outline" disabled={loading} onClick={() => setLoading(true)} />
  </div>;
}

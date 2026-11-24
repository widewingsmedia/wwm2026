// Permanent storage for contact-form enquiries (Vercel KV).
//
// Enquiries used to live only in the in-memory store (lib/admin/store.ts),
// which is wiped on every deploy. They are now saved to a KV hash
// (id → enquiry), so Admin › Enquiries and the dashboard keep every lead.
// Local development writes to a separate key so test submissions never mix
// with real leads. If KV is unreachable, the in-memory store is used as before.
import { kv } from '@vercel/kv';
import { store, type Enquiry } from './store';

const KEY = process.env.NODE_ENV === 'production' ? 'enquiries' : 'enquiries:dev';

type NewEnquiry = Omit<Enquiry, 'id' | 'receivedAt' | 'status'>;

export async function addEnquiry(e: NewEnquiry): Promise<Enquiry> {
  const enquiry: Enquiry = {
    ...e,
    id: `enq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: 'new',
    receivedAt: new Date().toISOString(),
  };
  try {
    await kv.hset(KEY, { [enquiry.id]: enquiry });
  } catch {
    return store.enquiries.add(e);
  }
  return enquiry;
}

export async function listEnquiries(): Promise<Enquiry[]> {
  try {
    const all = await kv.hgetall<Record<string, Enquiry>>(KEY);
    return Object.values(all ?? {})
      .sort((a, b) => new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime());
  } catch {
    return store.enquiries.list();
  }
}

export async function markEnquiryRead(id: string): Promise<void> {
  try {
    const enquiry = await kv.hget<Enquiry>(KEY, id);
    if (enquiry) await kv.hset(KEY, { [id]: { ...enquiry, status: 'read' } });
  } catch {
    store.enquiries.markRead(id);
  }
}

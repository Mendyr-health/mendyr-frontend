'use client';
import dynamic from 'next/dynamic';

const AdminWaitlist = dynamic(() => import('@/features/admin/components/AdminWaitlist'));

export default function AdminWaitlistPage() {
  return <AdminWaitlist />;
}

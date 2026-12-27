'use client';
import dynamic from 'next/dynamic';

const AdminContacts = dynamic(() => import('@/features/admin/components/AdminContacts'));

export default function AdminContactsPage() {
  return <AdminContacts />;
}

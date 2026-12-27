'use client';
import dynamic from 'next/dynamic';

const AdminNurses = dynamic(() => import('@/features/admin/components/AdminNurses'));

export default function AdminNursesPage() {
  return <AdminNurses />;
}

'use client';
import dynamic from 'next/dynamic';

const AdminPatients = dynamic(() => import('@/features/admin/components/AdminPatients'));

export default function AdminPatientsPage() {
  return <AdminPatients />;
}

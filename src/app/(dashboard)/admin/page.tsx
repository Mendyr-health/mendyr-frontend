'use client';
import dynamic from 'next/dynamic';

const AdminDashboard = dynamic(() => import('@/features/admin/components/AdminDashboard'));

export default function AdminDashboardPage() {
  return <AdminDashboard />;
}

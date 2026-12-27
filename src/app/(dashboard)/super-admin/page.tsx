'use client';
import dynamic from 'next/dynamic';

const SuperAdminDashboard = dynamic(
  () => import('@/features/super-admin/components/SuperAdminDashboard'),
);

export default function SuperAdminDashboardPage() {
  return <SuperAdminDashboard />;
}

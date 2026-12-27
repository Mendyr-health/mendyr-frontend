'use client';
import dynamic from 'next/dynamic';

const SuperAdminSettings = dynamic(
  () => import('@/features/super-admin/components/SuperAdminSettings'),
);

export default function SuperAdminSettingsPage() {
  return <SuperAdminSettings />;
}

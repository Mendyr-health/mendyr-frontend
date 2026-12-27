'use client';
import dynamic from 'next/dynamic';

const SuperAdminRoles = dynamic(() => import('@/features/super-admin/components/SuperAdminRoles'));

export default function SuperAdminRolesPage() {
  return <SuperAdminRoles />;
}

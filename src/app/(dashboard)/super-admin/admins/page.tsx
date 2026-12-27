'use client';
import dynamic from 'next/dynamic';

const SuperAdminAdmins = dynamic(
  () => import('@/features/super-admin/components/SuperAdminAdmins'),
);

export default function SuperAdminAdminsPage() {
  return <SuperAdminAdmins />;
}

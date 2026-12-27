'use client';
import dynamic from 'next/dynamic';

const SuperAdminAuditLogs = dynamic(
  () => import('@/features/super-admin/components/SuperAdminAuditLogs'),
);

export default function SuperAdminAuditLogsPage() {
  return <SuperAdminAuditLogs />;
}

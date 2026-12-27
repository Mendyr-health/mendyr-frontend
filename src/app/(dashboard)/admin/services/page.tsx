'use client';
import dynamic from 'next/dynamic';

const AdminServices = dynamic(() => import('@/features/admin/components/AdminServices'));

export default function AdminServicesPage() {
  return <AdminServices />;
}

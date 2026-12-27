'use client';
import dynamic from 'next/dynamic';

const NurseDashboard = dynamic(() => import('@/features/nurse/components/NurseDashboard'));

export default function NurseDashboardPage() {
  return <NurseDashboard />;
}

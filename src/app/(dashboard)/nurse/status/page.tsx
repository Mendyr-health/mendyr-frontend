'use client';
import dynamic from 'next/dynamic';

const NurseStatus = dynamic(() => import('@/features/nurse/components/NurseStatus'));

export default function NurseStatusPage() {
  return <NurseStatus />;
}

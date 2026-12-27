'use client';
import dynamic from 'next/dynamic';

const NurseSettings = dynamic(() => import('@/features/nurse/components/NurseSettings'));

export default function NurseSettingsPage() {
  return <NurseSettings />;
}

'use client';
import dynamic from 'next/dynamic';

const NurseProfile = dynamic(() => import('@/features/nurse/components/NurseProfile'));

export default function NurseProfilePage() {
  return <NurseProfile />;
}

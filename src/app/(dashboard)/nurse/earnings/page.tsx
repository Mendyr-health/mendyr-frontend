'use client';
import dynamic from 'next/dynamic';

const NurseEarnings = dynamic(() => import('@/features/nurse/components/NurseEarnings'));

export default function NurseEarningsPage() {
  return <NurseEarnings />;
}

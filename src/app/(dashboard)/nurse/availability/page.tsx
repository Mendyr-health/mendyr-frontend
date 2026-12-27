'use client';
import dynamic from 'next/dynamic';

const NurseAvailability = dynamic(() => import('@/features/nurse/components/NurseAvailability'));

export default function NurseAvailabilityPage() {
  return <NurseAvailability />;
}

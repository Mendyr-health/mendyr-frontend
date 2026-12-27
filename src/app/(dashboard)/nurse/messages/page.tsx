'use client';
import dynamic from 'next/dynamic';

const NurseMessages = dynamic(() => import('@/features/nurse/components/NurseMessages'));

export default function NurseMessagesPage() {
  return <NurseMessages />;
}

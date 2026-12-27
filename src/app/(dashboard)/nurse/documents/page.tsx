'use client';
import dynamic from 'next/dynamic';

const NurseDocuments = dynamic(() => import('@/features/nurse/components/NurseDocuments'));

export default function NurseDocumentsPage() {
  return <NurseDocuments />;
}

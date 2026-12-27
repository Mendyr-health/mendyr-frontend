'use client';
import dynamic from 'next/dynamic';

const PatientMessages = dynamic(() => import('@/features/patient/components/PatientMessages'));

export default function PatientMessagesPage() {
  return <PatientMessages />;
}

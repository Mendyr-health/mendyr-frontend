'use client';
import dynamic from 'next/dynamic';

const PatientSettings = dynamic(() => import('@/features/patient/components/PatientSettings'));

export default function PatientSettingsPage() {
  return <PatientSettings />;
}

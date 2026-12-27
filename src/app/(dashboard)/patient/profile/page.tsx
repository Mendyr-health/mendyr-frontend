'use client';
import dynamic from 'next/dynamic';

const PatientProfile = dynamic(() => import('@/features/patient/components/PatientProfile'));

export default function PatientProfilePage() {
  return <PatientProfile />;
}

'use client';
import dynamic from 'next/dynamic';

const PatientDashboard = dynamic(() => import('@/features/patient/components/PatientDashboard'));

export default function PatientDashboardPage() {
  return <PatientDashboard />;
}

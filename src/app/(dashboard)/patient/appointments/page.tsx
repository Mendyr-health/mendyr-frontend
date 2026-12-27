'use client';
import dynamic from 'next/dynamic';

const PatientAppointments = dynamic(
  () => import('@/features/patient/components/PatientAppointments'),
);

export default function PatientAppointmentsPage() {
  return <PatientAppointments />;
}

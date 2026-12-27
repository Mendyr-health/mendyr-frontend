'use client';
import dynamic from 'next/dynamic';

const NurseAppointments = dynamic(() => import('@/features/nurse/components/NurseAppointments'));

export default function NurseAppointmentsPage() {
  return <NurseAppointments />;
}

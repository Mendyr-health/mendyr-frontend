'use client';
import { useAuth } from '@/hooks/use-auth';
import {
  ADMIN_NAV_LINKS,
  SUPER_ADMIN_NAV_LINKS,
  NURSE_NAV_LINKS,
  PATIENT_NAV_LINKS,
} from '@/lib/constants';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';

const DashboardShell = dynamic(() => import('@/components/layout/DashboardShell'));

function getNavLinksForRole(role: string) {
  switch (role) {
    case 'SUPER_ADMIN':
      return SUPER_ADMIN_NAV_LINKS;
    case 'ADMIN':
      return ADMIN_NAV_LINKS;
    case 'NURSE':
      return NURSE_NAV_LINKS;
    case 'PATIENT':
      return PATIENT_NAV_LINKS;
    default:
      return [];
  }
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();

  if (loading) {
    return (
      <div className="flex min-h-[100svh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="border-primary h-10 w-10 animate-spin rounded-full border-2 border-t-transparent" />
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  // Determine role from pathname as fallback
  const roleFromPath = pathname.startsWith('/super-admin')
    ? 'SUPER_ADMIN'
    : pathname.startsWith('/admin')
      ? 'ADMIN'
      : pathname.startsWith('/nurse')
        ? 'NURSE'
        : 'PATIENT';

  const role = user?.role || roleFromPath;
  const navLinks = getNavLinksForRole(role);
  const userName = user?.fullName || 'User';

  return (
    <DashboardShell navLinks={navLinks} role={role} userName={userName} onLogout={logout}>
      {children}
    </DashboardShell>
  );
}

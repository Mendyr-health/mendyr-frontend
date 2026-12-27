import { DashboardSidebar } from '@/components/dashboard/sidebar';

interface NavLink {
  readonly label: string;
  readonly href: string;
  readonly icon: string;
}

interface DashboardShellProps {
  children: React.ReactNode;
  navLinks: readonly NavLink[];
  role: string;
  userName: string;
  onLogout: () => void;
}

export default function DashboardShell({
  children,
  navLinks,
  role,
  userName,
  onLogout,
}: DashboardShellProps) {
  return (
    <div className="min-h-[100svh]">
      <DashboardSidebar navLinks={navLinks} role={role} userName={userName} onLogout={onLogout} />
      <main className="min-h-[100svh] lg:pl-64">
        <div className="mx-auto max-w-7xl p-6 pt-16 lg:p-8">{children}</div>
      </main>
    </div>
  );
}

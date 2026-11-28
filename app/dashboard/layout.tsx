import '@/styles/globals.css';

export const metadata = {
  title: 'F1 AI Hub Dashboard',
  description: 'Dashboard per analisi F1 con AI',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <section className="space-y-8">{children}</section>;
}

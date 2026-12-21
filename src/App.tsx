import AdminDashboard from '@/components/AdminDashboard';
import Site from '@/site/Site';

export default function App() {
  if (window.location.pathname.startsWith('/admin')) {
    return <AdminDashboard />;
  }

  // The public landing page is Arabic-only (lang="ar" dir="rtl" is set in index.html).
  return <Site />;
}

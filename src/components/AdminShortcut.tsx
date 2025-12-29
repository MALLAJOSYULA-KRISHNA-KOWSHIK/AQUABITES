import { Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminShortcut = () => {
  return (
    <Link
      to="/admin"
      aria-label="Go to admin"
      className="fixed bottom-5 left-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ocean-900 text-white shadow-lg shadow-ocean-900/30 ring-2 ring-white/20 transition hover:scale-105 hover:bg-ocean-800 hover:ring-primary"
    >
      <Shield className="w-5 h-5" />
    </Link>
  );
};

export default AdminShortcut;

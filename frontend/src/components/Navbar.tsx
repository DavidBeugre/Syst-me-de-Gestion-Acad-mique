import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'bg-academic-600 text-white' : 'text-academic-100 hover:bg-academic-600';
  };

  return (
    <nav className="academic-header sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-2xl font-bold text-white">UI</span>
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold tracking-tight">UICI_ISN</h1>
              <p className="text-sm text-academic-200">Gestion Académique</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${isActive('/')}`}
            >
              Tableau de bord
            </Link>
            <Link
              to="/colleges"
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${isActive('/colleges')}`}
            >
              Collèges
            </Link>
            <Link
              to="/enseignants"
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${isActive('/enseignants')}`}
            >
              Enseignants
            </Link>
            <Link
              to="/etudiants"
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${isActive('/etudiants')}`}
            >
              Étudiants
            </Link>
            <Link
              to="/notes"
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${isActive('/notes')}`}
            >
              Notes
            </Link>
            <Link
              to="/statistiques"
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${isActive('/statistiques')}`}
            >
              Statistiques
            </Link>
          </div>

          <div className="md:hidden">
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </label>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-300 rounded-box w-52">
                <li><Link to="/">Tableau de bord</Link></li>
                <li><Link to="/colleges">Collèges</Link></li>
                <li><Link to="/enseignants">Enseignants</Link></li>
                <li><Link to="/etudiants">Étudiants</Link></li>
                <li><Link to="/notes">Notes</Link></li>
                <li><Link to="/statistiques">Statistiques</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

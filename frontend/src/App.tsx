import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Colleges from './pages/Colleges';
import Enseignants from './pages/Enseignants';
import Etudiants from './pages/Etudiants';
import Notes from './pages/Notes';
import Statistiques from './pages/Statistiques';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-base-200">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/colleges" element={<Colleges />} />
            <Route path="/enseignants" element={<Enseignants />} />
            <Route path="/etudiants" element={<Etudiants />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/statistiques" element={<Statistiques />} />
          </Routes>
        </main>
        <footer className="bg-academic-800 text-white py-6 mt-16">
          <div className="container mx-auto px-4 text-center">
            <p className="font-display text-lg">UICI_ISN - Système de Gestion Académique</p>
            <p className="text-academic-200 text-sm mt-2">© 2026 - Tous droits réservés</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;

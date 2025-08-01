import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginCliente from './pages/cliente/LoginCliente';
import RegisterCliente from './pages/cliente/RegisterCliente';
import LoginAdmin from './pages/admin/LoginAdmin';
import DashboardCliente from './pages/cliente/DashboardCliente';
import NuovaTransazione from './pages/cliente/NuovaTransazione';
import ElencoTransazioni from './pages/cliente/ElencoTransazioni';
import ProfiloCliente from './pages/cliente/ProfiloCliente';
import ModificaProfilo from './pages/cliente/ModificaProfiloCliente';
import ModificaPassword from './pages/cliente/ModificaPasswordCliente';
import DashboardAdmin from './pages/admin/DashboardAdmin';
import ClientiAdmin from './pages/admin/ClientiAdmin';
import ModificaClienteAdmin from './pages/admin/ModificaClienteAdmin';
import NuovoClienteAdmin from './pages/admin/NuovoClienteAdmin';
import ContiAdmin from './pages/admin/ContiAdmin';
import TransazioniAdmin from './pages/admin/TransazioniAdmin';
import ModificaTransazioneAdmin from './pages/admin/ModificaTransazioneAdmin';
import NuovaTransazioneAdmin from './pages/admin/NuovaTransazioneAdmin';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';

// Componente principale
function App() {
  return (
    <Router>
      <Routes>
        {/* Rotte autenticazione */}
        <Route path="/" element={<LoginCliente />} />
        <Route path="/register" element={<RegisterCliente />} />
        <Route path="/admin/login" element={<LoginAdmin />} />

        {/* Rotte protette cliente */}
        <Route 
          path="/cliente/dashboard" 
          element={
            <ProtectedRoute ruoloRichiesto="cliente">
              <DashboardCliente />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/cliente/nuova-transazione" 
          element={
            <ProtectedRoute ruoloRichiesto="cliente">
              <NuovaTransazione />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/cliente/transazioni" 
          element={
            <ProtectedRoute ruoloRichiesto="cliente">
              <ElencoTransazioni />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/cliente/profilo" 
          element={
            <ProtectedRoute ruoloRichiesto="cliente">
              <ProfiloCliente />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/cliente/modifica-profilo" 
          element={
            <ProtectedRoute ruoloRichiesto="cliente">
              <ModificaProfilo />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/cliente/modifica-password" 
          element={
            <ProtectedRoute ruoloRichiesto="cliente">
              <ModificaPassword />
            </ProtectedRoute>
         } 
        />
        {/* Rotte protette admin */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <DashboardAdmin />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/admin/clienti" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <ClientiAdmin />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/admin/clienti/:id/modifica" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <ModificaClienteAdmin />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/admin/clienti/nuovo" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <NuovoClienteAdmin />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/admin/conti" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <ContiAdmin />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/admin/transazioni" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <TransazioniAdmin />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/admin/transazioni/:id/modifica" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <ModificaTransazioneAdmin />
            </ProtectedRoute>
         } 
        />
        <Route 
          path="/admin/transazioni/nuova" 
          element={
            <ProtectedRoute ruoloRichiesto="admin">
              <NuovaTransazioneAdmin />
            </ProtectedRoute>
         } 
        />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;


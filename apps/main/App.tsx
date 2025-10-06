import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from '../shared/contexts/AuthContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Main App Pages
import { Home } from './pages/Home';

// Services Project Pages
import { Services } from '../services/pages/Services';
import { ServicesHome } from '../services/pages/ServicesHome';

// Shared Pages
import { About } from '../shared/pages/About';
import { Contact } from '../shared/pages/Contact';
import { Projects } from '../shared/pages/Projects';
import { Login } from '../shared/pages/Login';
import { Register } from '../shared/pages/Register';
import { ForgotPassword } from '../shared/pages/ForgotPassword';
import { Terms } from '../shared/pages/Terms';
import { Privacy } from '../shared/pages/Privacy';

function AppContent() {
  const location = useLocation();
  const isAuthPage = ['/login', '/register', '/forgot-password'].includes(location.pathname);

  return (
    <div className="min-h-screen bg-background">
      {!isAuthPage && <Header />}
      <main className={isAuthPage ? '' : 'pt-0'}>
        <Routes>
          {/* Main Landing Page */}
          <Route path="/" element={<Home />} />
          
          {/* Services Project Routes */}
          <Route path="/services" element={<Services />} />
          <Route path="/services-home" element={<ServicesHome />} />
          
          {/* Shared Public Routes */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects" element={<Projects />} />
          
          {/* Authentication Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Legal Routes */}
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          
          {/* 404 Route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
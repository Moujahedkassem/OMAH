import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './apps/shared/contexts/AuthContext';
import { ToastProvider } from './apps/shared/components/ui/toast';
import { Header } from './apps/main/components/Header';
import { Footer } from './apps/main/components/Footer';

// Main App Pages
import { Home } from './apps/main/pages/Home';

// Services Project Pages
import { Services } from './apps/services/pages/Services';
import { ServicesHome } from './apps/services/pages/ServicesHome';

// Shared Pages
import { About } from './apps/shared/pages/About';
import { Contact } from './apps/shared/pages/Contact';
import { Projects } from './apps/shared/pages/Projects';
import { Login } from './apps/shared/pages/Login';
import { Register } from './apps/shared/pages/Register';
import { ForgotPassword } from './apps/shared/pages/ForgotPassword';
import { Terms } from './apps/shared/pages/Terms';
import { Privacy } from './apps/shared/pages/Privacy';

function AppContent() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <Routes>
          {/* Main App Routes */}
          <Route path="/" element={<Home />} />
          
          {/* Services Routes */}
          <Route path="/services" element={<Services />} />
          <Route path="/services-home" element={<ServicesHome />} />
          
          {/* Shared Routes */}
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          
          {/* Legal Routes */}
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}
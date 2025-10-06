import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Services } from './pages/Services';

export default function ServicesApp() {
  return (
    <Routes>
      <Route path="/services" element={<Services />} />
    </Routes>
  );
}

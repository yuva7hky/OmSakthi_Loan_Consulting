import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ContactPage } from '../pages/ContactPage';
import { EnquiryPage } from '../pages/EnquiryPage';
import { HomePage } from '../pages/HomePage';
import { ManagerPage } from '../pages/ManagerPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ServicesPage } from '../pages/ServicesPage';

export const AppRouter: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/manager" element={<ManagerPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/enquiry" element={<EnquiryPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

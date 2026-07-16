import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import {
  SocialFab,
  ScrollToTop,
  CookieAccessibility,
} from "./components/common";
import {
  HomePage,
  ServiceDetailPage,
  AboutPage,
  ContactPage,
  FAQPage,
  PrivacyPage,
  TermsPage,
} from "./pages";
import { getPrimaryServicePath } from "./config/constants";

function AppContent() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/services"
          element={<Navigate to={getPrimaryServicePath()} replace />}
        />
        <Route path="/services/:serviceKey" element={<ServiceDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
      <SocialFab />
      <CookieAccessibility />
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;

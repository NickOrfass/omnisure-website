import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import ScrollToTop from './components/ScrollToTop';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';

// Everything but the homepage loads on demand — visiting "/" shouldn't
// download the JS for every other page in the site up front.
const Team = lazy(() => import('@/pages/Team'));
const InsuranceSolutions = lazy(() => import('@/pages/InsuranceSolutions'));
const IndividualInsurance = lazy(() => import('@/pages/IndividualInsurance'));
const BusinessInsurance = lazy(() => import('@/pages/BusinessInsurance'));
const ClaimsSupport = lazy(() => import('@/pages/ClaimsSupport'));
const Partners = lazy(() => import('@/pages/Partners'));
const Contact = lazy(() => import('@/pages/Contact'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const CookiePolicy = lazy(() => import('@/pages/CookiePolicy'));
const Terms = lazy(() => import('@/pages/Terms'));
const CarInsurance = lazy(() => import('@/pages/CarInsurance'));
const HomeInsurance = lazy(() => import('@/pages/HomeInsurance'));
const HealthInsurance = lazy(() => import('@/pages/HealthInsurance'));
const LifeInsurance = lazy(() => import('@/pages/LifeInsurance'));
const TravelInsurance = lazy(() => import('@/pages/TravelInsurance'));
// Add page imports here

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<Navigate to="/team" replace />} />
            <Route path="/team" element={<Team />} />
            <Route path="/insurance-solutions" element={<InsuranceSolutions />} />
            <Route path="/individual-insurance" element={<IndividualInsurance />} />
            <Route path="/car-insurance" element={<CarInsurance />} />
            <Route path="/home-insurance" element={<HomeInsurance />} />
            <Route path="/health-insurance" element={<HealthInsurance />} />
            <Route path="/life-insurance" element={<LifeInsurance />} />
            <Route path="/travel-insurance" element={<TravelInsurance />} />
            <Route path="/business-insurance" element={<BusinessInsurance />} />
            <Route path="/claims-support" element={<ClaimsSupport />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/cookie-policy" element={<CookiePolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  )
}

export default App

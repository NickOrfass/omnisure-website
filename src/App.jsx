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
const Contact = lazy(() => import('@/pages/Contact'));
const CarInsurance = lazy(() => import('@/pages/CarInsurance'));
const HomeInsurance = lazy(() => import('@/pages/HomeInsurance'));
const HealthInsurance = lazy(() => import('@/pages/HealthInsurance'));
const LifeInsurance = lazy(() => import('@/pages/LifeInsurance'));
const AccidentInsurance = lazy(() => import('@/pages/AccidentInsurance'));
const BoatInsurance = lazy(() => import('@/pages/BoatInsurance'));
const BusinessPropertyInsurance = lazy(() => import('@/pages/BusinessPropertyInsurance'));
const ProfessionalLiabilityInsurance = lazy(() => import('@/pages/ProfessionalLiabilityInsurance'));
const GeneralLiabilityInsurance = lazy(() => import('@/pages/GeneralLiabilityInsurance'));
const EmployerLiabilityInsurance = lazy(() => import('@/pages/EmployerLiabilityInsurance'));
const CyberInsurance = lazy(() => import('@/pages/CyberInsurance'));
const CorporateHealthInsurance = lazy(() => import('@/pages/CorporateHealthInsurance'));
const CommercialVehicleInsurance = lazy(() => import('@/pages/CommercialVehicleInsurance'));
const TravelInsurance = lazy(() => import('@/pages/TravelInsurance'));
const PetInsurance = lazy(() => import('@/pages/PetInsurance'));
const ForeignersInsurance = lazy(() => import('@/pages/ForeignersInsurance'));
const SavingsPlan = lazy(() => import('@/pages/SavingsPlan'));
const ChildHealthInsurance = lazy(() => import('@/pages/ChildHealthInsurance'));
// Add page imports here

// Οι διαδρομές είναι ξεχωριστά από τον router, για να τις αποδίδει και το build (src/entry-server.jsx).
export function AppRoutes() {
  return (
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
            <Route path="/personal-accident-insurance" element={<AccidentInsurance />} />
            <Route path="/boat-insurance" element={<BoatInsurance />} />
            <Route path="/pet-insurance" element={<PetInsurance />} />
            <Route path="/foreigners-insurance" element={<ForeignersInsurance />} />
            <Route path="/savings-plan" element={<SavingsPlan />} />
            <Route path="/child-health-insurance" element={<ChildHealthInsurance />} />
            <Route path="/business-property-insurance" element={<BusinessPropertyInsurance />} />
            <Route path="/professional-liability" element={<ProfessionalLiabilityInsurance />} />
            <Route path="/general-liability" element={<GeneralLiabilityInsurance />} />
            <Route path="/employer-liability" element={<EmployerLiabilityInsurance />} />
            <Route path="/cyber-insurance" element={<CyberInsurance />} />
            <Route path="/corporate-health-insurance" element={<CorporateHealthInsurance />} />
            <Route path="/commercial-vehicle-insurance" element={<CommercialVehicleInsurance />} />
            <Route path="/business-insurance" element={<BusinessInsurance />} />
            <Route path="/claims-support" element={<ClaimsSupport />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>
        </Routes>
      </Suspense>
  )
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppRoutes />
    </Router>
  )
}

export default App

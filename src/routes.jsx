import Layout from './components/layout/Layout';
import RouteError from './components/common/RouteError';
import NotFoundPage from './components/common/NotFoundPage';
import HomePage from './components/home/HomePage';
import AboutPage from './components/about/AboutPage';
import ServicesPage from './components/services/ServicesPage';
import ContactPage from './components/contact/ContactPage';
import CNCConversionsPage from './components/cnc-conversions/CNCConversionsPage';
import AutomationRetrofitsPage from './components/automation-retrofits/AutomationRetrofitsPage';
import CADDraftingPage from './components/cad-drafting/CADDraftingPage';
import CustomMachineryPage from './components/custom-machinery/CustomMachineryPage';
import WebSoftwarePage from './components/web-software/WebSoftwarePage';
import GoogleAdsPage from './components/google-ads/GoogleAdsPage';
import WebsiteAuditPage from './components/website-audit/WebsiteAuditPage';
import CaseStudiesPage from './components/case-studies/CaseStudiesPage';
import PricingPage from './components/pricing/PricingPage';
import ThankYouPage from './components/thank-you/ThankYouPage';
import WorkshopSoftwarePage from './components/workshop-software/WorkshopSoftwarePage';
import MotorArmourPage from './components/motorarmour/MotorArmourPage';
import ProjectPage from './components/projects/ProjectPage';
import HowItWorksPage from './components/how-it-works/HowItWorksPage';
import DesignPackPage from './components/offers/DesignPackPage';
import CapacityReportPage from './components/offers/CapacityReportPage';
import CT12ProductPage from './components/offers/CT12ProductPage';
import { projects } from './data/projects';

export const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'projects/:id', element: <ProjectPage />, getStaticPaths: () => projects.map((p) => `/projects/${p.id}`) },
      { path: 'cnc-conversions', element: <CNCConversionsPage /> },
      { path: 'automation-retrofits', element: <AutomationRetrofitsPage /> },
      { path: 'cad-design-drafting', element: <CADDraftingPage /> },
      { path: 'custom-machinery-design', element: <CustomMachineryPage /> },
      { path: 'web-software-engineering', element: <WebSoftwarePage /> },
      { path: 'google-ads', element: <GoogleAdsPage /> },
      { path: 'website-audit', element: <WebsiteAuditPage /> },
      { path: 'workshop-software', element: <WorkshopSoftwarePage /> },
      { path: 'motorarmour', element: <MotorArmourPage /> },
      { path: 'case-studies', element: <CaseStudiesPage /> },
      { path: 'how-it-works', element: <HowItWorksPage /> },
      { path: 'design-pack', element: <DesignPackPage /> },
      // /plant-visualisation is parked until the client consents to the plant images (Tiaan, 20 Nov 2026). Page: components/offers/PlantVisualisationPage.jsx
      // Its temporary redirect to /services, and the permanent ones for /quote, /portfolio and /blog, are in vercel.json.
      { path: 'machine-capacity-report', element: <CapacityReportPage /> },
      { path: 'products/ct12-420', element: <CT12ProductPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: 'thank-you', element: <ThankYouPage /> },
      // '404' is prerendered to dist/404.html, which Vercel serves with status 404; '*' shows the same page for in-app navigation.
      { path: '404', element: <NotFoundPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];

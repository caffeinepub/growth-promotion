import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import SiteLayout from './components/SiteLayout';
import HomePage from './pages/HomePage';
import JoinAsCreatorPage from './pages/JoinAsCreatorPage';
import HireCreatorsPage from './pages/HireCreatorsPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';
import TermsDisclaimerPage from './pages/TermsDisclaimerPage';

const rootRoute = createRootRoute({
  component: () => (
    <SiteLayout>
      <Outlet />
    </SiteLayout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const joinCreatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/join-creator',
  component: JoinAsCreatorPage,
});

const hireCreatorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hire-creators',
  component: HireCreatorsPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/about',
  component: AboutUsPage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/contact',
  component: ContactUsPage,
});

const termsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/terms',
  component: TermsDisclaimerPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  joinCreatorRoute,
  hireCreatorsRoute,
  aboutRoute,
  contactRoute,
  termsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

import { createBrowserRouter } from 'react-router';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { CareersPage } from './pages/CareersPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { StartProjectPage } from './pages/StartProjectPage';
import { AdminRoute } from './pages/AdminRoute.jsx';
import { AdminLoginPage } from './pages/AdminLoginPage.jsx';
export const router = createBrowserRouter([
    {
        path: '/',
        Component: HomePage
    },
    {
        path: '/services',
        Component: ServicesPage
    },
    {
        path: '/about',
        Component: AboutPage
    },
    {
        path: '/projects',
        Component: ProjectsPage
    },
    {
        path: '/contact',
        Component: ContactPage
    },
    {
        path: '/blog',
        Component: BlogPage
    },
    {
        path: '/careers',
        Component: CareersPage
    },
    {
        path: '/case-studies',
        Component: CaseStudyPage
    },
    {
        path: '/start-project',
        Component: StartProjectPage
    },
    {
        path: '/admin',
        Component: AdminRoute
    },
    {
        path: '/admin-login',
        Component: AdminLoginPage
    }
]);

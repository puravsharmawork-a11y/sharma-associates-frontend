import { Routes, Route } from 'react-router-dom';

import ScrollToHash from './components/ScrollToHash.jsx';
import PublicLayout from './components/layout/PublicLayout.jsx';
import AdminLayout from './components/layout/AdminLayout.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';

import Home from './pages/public/Home.jsx';
import About from './pages/public/About.jsx';
import Services from './pages/public/Services.jsx';
import Projects from './pages/public/Projects.jsx';
import ProjectDetail from './pages/public/ProjectDetail.jsx';
import Contact from './pages/public/Contact.jsx';
import NotFound from './pages/public/NotFound.jsx';

import Login from './pages/admin/Login.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import ManageProjects from './pages/admin/ManageProjects.jsx';
import ManageServices from './pages/admin/ManageServices.jsx';
import ManageTestimonials from './pages/admin/ManageTestimonials.jsx';
import ManageTeam from './pages/admin/ManageTeam.jsx';
import Enquiries from './pages/admin/Enquiries.jsx';

export default function App() {
  return (
    <>
      <ScrollToHash />
      <Routes>
        {/* Public site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Admin auth */}
        <Route path="/admin/login" element={<Login />} />

        {/* Admin dashboard (protected) */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/projects" element={<ManageProjects />} />
            <Route path="/admin/services" element={<ManageServices />} />
            <Route path="/admin/testimonials" element={<ManageTestimonials />} />
            <Route path="/admin/team" element={<ManageTeam />} />
            <Route path="/admin/enquiries" element={<Enquiries />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
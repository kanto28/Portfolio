import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout, AdminShell, RequireAuth } from '../../components/admin/AdminLayout';
import LoginPage from './LoginPage';
import DashboardPage from './DashboardPage';
import ProfilePage from './ProfilePage';
import ExperiencesPage from './ExperiencesPage';
import ProjectsAdminPage from './ProjectsAdminPage';
import SkillsPage from './SkillsPage';
import EducationPage from './EducationPage';
import MessagesPage from './MessagesPage';

export default function AdminRoutes() {
  // L'admin est en français et n'a pas à être indexé.
  useEffect(() => {
    const previousLang = document.documentElement.lang;
    document.documentElement.lang = 'fr';
    document.title = 'Admin · Kanto';
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => {
      document.documentElement.lang = previousLang;
      robots.remove();
    };
  }, []);

  return (
    <AdminShell>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="profil" element={<ProfilePage />} />
          <Route path="experiences" element={<ExperiencesPage />} />
          <Route path="projets" element={<ProjectsAdminPage />} />
          <Route path="competences" element={<SkillsPage />} />
          <Route path="formation" element={<EducationPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AdminShell>
  );
}

import { Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell.jsx';
import OverviewPage from './pages/OverviewPage.jsx';
import OperationsPage from './pages/OperationsPage.jsx';
import OperationFormPage from './pages/OperationFormPage.jsx';
import OperationDetailPage from './pages/OperationDetailPage.jsx';
import AnalyticsPage from './pages/AnalyticsPage.jsx';
import CategoriesPage from './pages/CategoriesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<OverviewPage />} />
        <Route path="operations" element={<OperationsPage />} />
        <Route path="operations/new" element={<OperationFormPage />} />
        <Route path="operations/:id" element={<OperationDetailPage />} />
        <Route path="operations/:id/edit" element={<OperationFormPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

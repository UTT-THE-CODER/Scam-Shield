import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home, { Tips } from './pages/Home';
import Checker from './pages/Checker';
import Result from './pages/Result';
import Reports from './pages/Reports';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/message" element={<Checker key="message" type="message" />} />
        <Route path="/url" element={<Checker key="url" type="url" />} />
        <Route path="/result" element={<Result />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}

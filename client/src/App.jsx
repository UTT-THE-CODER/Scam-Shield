import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Checker from './pages/Checker';
import Result from './pages/Result';
import SafetyGuide from './pages/SafetyGuide';
import Reports from './pages/Reports';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/message" element={<div className="panel mx-auto max-w-2xl"><Checker key="message" type="message" /></div>} />
        <Route path="/url" element={<div className="panel mx-auto max-w-2xl"><Checker key="url" type="url" /></div>} />
        <Route path="/result" element={<div className="mx-auto max-w-3xl"><Result /></div>} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/tips" element={<SafetyGuide />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  );
}

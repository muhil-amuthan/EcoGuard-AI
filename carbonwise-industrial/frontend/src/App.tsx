import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import DataInput from './pages/DataInput';
import BudgetOptimizer from './pages/BudgetOptimizer';
import Simulator from './pages/Simulator';
import Automation from './pages/Automation';

const App: React.FC = () => {
  const demo = window.location.hostname.endsWith('.vercel.app');
  return (
    <Router>
      <div className="min-h-screen bg-slate-950">
        <Navbar />
        {demo && <div role="note" className="bg-amber-100 text-amber-950 p-3 text-center text-sm font-semibold">Educational industrial-carbon demo • Synthetic data only • No real factory monitoring, uploads, or device control. Estimates are illustrative.</div>}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/data" element={demo ? <p className="text-white">Data upload is disabled on the public demo. Explore the synthetic dataset in the dashboard.</p> : <DataInput />} />
            <Route path="/optimize" element={<BudgetOptimizer />} />
            <Route path="/simulator" element={<Simulator />} />
            <Route path="/automation" element={<Automation />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;

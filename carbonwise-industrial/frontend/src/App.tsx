import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import DataInput from './pages/DataInput';
import BudgetOptimizer from './pages/BudgetOptimizer';
import Simulator from './pages/Simulator';
import Automation from './pages/Automation';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/data" element={<DataInput />} />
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

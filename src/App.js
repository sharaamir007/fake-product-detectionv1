import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './utils/toast';
import Header from './components/Header';
import Home from './pages/Home';
import Admin from './pages/Admin';

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="App">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;
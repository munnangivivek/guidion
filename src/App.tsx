import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Validate from './pages/Validate';
import Dashboard from './pages/Dashboard';

// DESIGNER NOTE: Main App component with routing
// All pages are organized here

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/validate" element={<Validate />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
        </Router>
    );
}

export default App;

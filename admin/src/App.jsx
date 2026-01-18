import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Content from './pages/Content';
import Inbox from './pages/Inbox';
import Users from './pages/Users';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100 font-sans text-gray-900">
        <Sidebar />
        <div className="flex-1 ml-64 overflow-y-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/content" element={<Content />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/users" element={<Users />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

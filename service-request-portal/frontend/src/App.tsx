import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RequestsPage from './pages/RequestsPage';
import RequestFormPage from './pages/RequestFormPage';
import RequestDetailPage from './pages/RequestDetailPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RequestsPage />} />
        <Route path="/new" element={<RequestFormPage />} />
        <Route path="/edit/:id" element={<RequestFormPage />} />
        <Route path="/requests/:id" element={<RequestDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
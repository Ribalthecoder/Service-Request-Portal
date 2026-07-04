import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RequestsPage from './pages/RequestsPage';
import RequestFormPage from './pages/RequestFormPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RequestsPage />} />
        <Route path="/new" element={<RequestFormPage />} />
        <Route path="/edit/:id" element={<RequestFormPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
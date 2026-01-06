import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { DonationPage } from './pages/DonationPage';
import { TransferDetailsPage } from './pages/TransferDetailsPage';
import { DonationSuccessPage } from './pages/DonationSuccessPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wplac" element={<DonationPage />} />
        <Route path="/przelew" element={<TransferDetailsPage />} />
        <Route path="/dziekujemy" element={<DonationSuccessPage />} />
      </Routes>
    </Router>
  );
}

export default App;

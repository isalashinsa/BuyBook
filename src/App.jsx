import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import FeedPage from './pages/FeedPage';
import ItemPage from './pages/ItemPage';
import CheckoutPage from './pages/CheckoutPage';
import ProfilePage from './pages/ProfilePage';
import AboutUsPage from './pages/AboutUsPage';
import AddBookPage from './pages/AddBookPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/item/:id" element={<ItemPage />} />
        <Route path="/checkout/:id" element={<CheckoutPage />} />
        <Route path="/profile/:type/:id" element={<ProfilePage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/seller/add-book" element={<AddBookPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

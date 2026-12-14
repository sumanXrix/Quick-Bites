import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Menu from './pages/Menu';
import FoodDetails from './pages/FoodDetails';
import CartPage from './pages/CartPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Orders from './pages/Orders';
import Profile from './pages/Profile';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminFoods from './admin/AdminFoods';
import FoodForm from './admin/FoodForm';
import AdminOrders from './admin/AdminOrders';
import './App.css';
import './index.css';

function NotFound() { return <main className="page-container"><h1>Page not found</h1><p>The page you're looking for doesn't exist.</p><a className="btn btn-primary" href="/">Go Home</a></main>; }
function App() {
  return <BrowserRouter><Navbar /><Routes>
    <Route path="/" element={<Home />} /><Route path="/menu" element={<Menu />} /><Route path="/food/:id" element={<FoodDetails />} /><Route path="/cart" element={<CartPage />} />
    <Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} />
    <Route path="/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} /><Route path="/profile" element={<Profile />} />
    <Route path="/admin" element={<ProtectedRoute admin><AdminLayout /></ProtectedRoute>}>
      <Route index element={<AdminDashboard />} /><Route path="foods" element={<AdminFoods />} /><Route path="foods/new" element={<FoodForm />} /><Route path="foods/:id/edit" element={<FoodForm />} /><Route path="orders" element={<AdminOrders />} />
    </Route>
    <Route path="*" element={<NotFound />} />
  </Routes></BrowserRouter>;
}
export default App;

import { render, screen } from '@testing-library/react';
import App from './App';
import Login from "./pages/Login";

<Routes>
  <Route path="/" element={<Dashboard />} />
  <Route path="/products" element={<Products />} />
  <Route path="/orders" element={<Orders />} />
  <Route path="/login" element={<Login />} />
</Routes>


test('renders learn react link', () => {
  render(<App />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});

import { Link } from "react-router-dom";
import "./Navbar.css" // keep component-level CSS

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="buttons">
      <Link to="/dashboard " className="button1">Dashboard</Link>
      <Link to="/products" className="button2">Products</Link>
      <Link to="/orders" className="button3">Orders</Link>
    </div>
    </nav>
  );
}

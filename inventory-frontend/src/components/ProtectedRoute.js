import { useStore } from "../store/useStore";
import { Navigate } from "react-router-dom";

// This component only protects children, it doesn't need to import Navbar or pages
export default function ProtectedRoute({ children }) {
  const { token } = useStore();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

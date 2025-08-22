import "./Products.css";
import { useEffect } from "react";
import { useStore } from "../store/useStore";

export default function Products() {
  const { products, fetchProducts, deleteProduct, user } = useStore();

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  return (
    <div className="p-4">
      <div className="page-container">
      <table className="w-full border">
        <thead>
          <tr>
            <th>ID</th><th>SKU</th><th>Name</th><th>Price</th><th>Active</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} className="border">
              <td>{p.id}</td>
              <td>{p.sku}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.is_active ? "Yes" : "No"}</td>
              <td>
                {user.role === "admin" && (
                  <button 
                    onClick={() => deleteProduct(p.id)} 
                    className="text-red-600"
                  >
                    Delete
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

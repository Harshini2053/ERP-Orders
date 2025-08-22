import "./Orders.css";
import { useEffect } from "react";
import { useStore } from "../store/useStore";

export default function Orders() {
  const { orders, fetchOrders } = useStore();

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  return (
    <div className="page-container">
      <div className="page-container">
      <table className="w-full border">
        <thead>
          <tr>
            <th>ID</th><th>Status</th><th>Created</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border">
              <td>{o.id}</td>
              <td>{o.status}</td>
              <td>{o.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) return;
    try {
      const response = await axios.post(
        "http://localhost:7000/api/order/list",
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  const statusHandler = async (e, orderId) => {
    try {
      const response = await axios.post(
        "http://localhost:7000/api/order/status",
        { orderId, status: e.target.value },
        { headers: { token } }
      );
      if (response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div className="p-6 bg-blue-50 min-h-screen">
      <h3 className="text-3xl font-bold mb-6 text-blue-900 text-center">Orders Management</h3>
      <div className="overflow-x-auto shadow-lg rounded-lg">
        <table className="w-full table-auto border-collapse border border-blue-300 bg-white rounded-lg">
          <thead>
            <tr className="bg-gray-900 text-white text-lg">
              <th className="border border-blue-300 px-4 py-3">Customer</th>
              <th className="border border-blue-300 px-4 py-3">Items</th>
              <th className="border border-blue-300 px-4 py-3">Address</th>
              <th className="border border-blue-300 px-4 py-3">Payment</th>
              <th className="border border-blue-300 px-4 py-3">Method</th>
              <th className="border border-blue-300 px-4 py-3">Amount</th>
              <th className="border border-blue-300 px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr
                key={index}
                className={`text-center border border-blue-300 ${
                  index % 2 === 0 ? "bg-blue-100" : "bg-blue-200"
                } hover:bg-blue-300 transition duration-200`}
              >
                <td className="border border-blue-300 px-4 py-3 font-medium text-blue-900">
                  {order.address.firstName} {order.address.lastName}
                </td>
                <td className="border border-blue-300 px-4 py-3 text-blue-800">
                  {order.items.map((item, idx) => (
                    <p key={idx} className="font-semibold">
                      {item.name} x {item.quantity} ({item.size})
                    </p>
                  ))}
                </td>
                <td className="border border-blue-300 px-4 py-3 text-gray-700">
                  {order.address.street}, {order.address.city}, {order.address.state}
                </td>
                <td className="border border-blue-300 px-4 py-3 font-bold flex items-center justify-center space-x-2">
                  {order.payment ? (
                    <>
                      <FaCheckCircle className="text-blue-600 text-xl" />
                      <span className="text-blue-600 font-semibold">Success</span>
                    </>
                  ) : (
                    <>
                      <FaTimesCircle className="text-red-600 text-xl" />
                      <span className="text-red-600 font-semibold">Pending</span>
                    </>
                  )}
                </td>

                <td className="border border-blue-300 px-4 py-3 text-green-600 font-semibold">
                  {order.paymentMethod}
                </td>
                <td className="border border-blue-300 px-4 py-3 font-bold text-blue-900">
                  sh. {order.amount}
                </td>
                <td className="border border-blue-300 px-4 py-3">
                  <select
                    onChange={(e) => statusHandler(e, order._id)}
                    className="p-2 border rounded-lg text-white bg-blue-500 hover:bg-blue-700 transition"
                  >
                    <option value="OrderPlaced">Order Placed</option>
                    <option value="Packing">Packing</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Out for delivery">Out for Delivery</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;

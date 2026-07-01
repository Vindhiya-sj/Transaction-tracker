import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

function AdminDashboard() {
  const [chartData, setChartData] = useState([]);
  const [data, setData] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchRegistrationStats();
    fetchUser();
    fetchTransactions();
  }, []);

  // Registration Chart
  const fetchRegistrationStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/user/registration_stats"
      );
      setChartData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Users
  const fetchUser = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/user/userdata",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setData(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Transactions
  const fetchTransactions = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/transaction/admin/transactions",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      setTransactions(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Enable User
  const enableUser = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/user/enable/${id}`
      );

      fetchUser();
    } catch (err) {
      console.log(err);
    }
  };

  // Disable User
  const disableUser = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/user/disable/${id}`
      );

      fetchUser();
    } catch (err) {
      console.log(err);
    }
  };

  // Dashboard Counts
  const totalUsers = data.length;

  const totalTransactions = transactions.length;

  const totalCredit = transactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalDebit = transactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const currentBalance = totalCredit - totalDebit;

  return (
    <div className="admin-dashboard">

      <h1>Admin Dashboard</h1>

      {/* Cards */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
          flexWrap: "wrap",
        }}
      >
        <div className="card">
          <h3>Total Users</h3>
          <p>{totalUsers}</p>
        </div>

        <div className="card">
          <h3>Total Transactions</h3>
          <p>{totalTransactions}</p>
        </div>

        <div className="card">
          <h3>Total Credit</h3>
          <p>₹ {totalCredit}</p>
        </div>

        <div className="card">
          <h3>Total Debit</h3>
          <p>₹ {totalDebit}</p>
        </div>

        <div className="card">
          <h3>Current Balance</h3>
          <p>₹ {currentBalance}</p>
        </div>
      </div>

      {/* Chart */}

      <LineChart width={900} height={350} data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="count"
          stroke="#8884d8"
          name="User Registrations"
        />
      </LineChart>

      <br />

      {/* User Table */}

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Enable</th>
            <th>Disable</th>
          </tr>
        </thead>

        <tbody>
          {data.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>{user.status || "enabled"}</td>

              <td>
                <button
                  onClick={() => enableUser(user._id)}
                  disabled={user.status === "enabled"}
                >
                  Enable
                </button>
              </td>

              <td>
                <button
                  onClick={() => disableUser(user._id)}
                  disabled={user.status === "disabled"}
                >
                  Disable
                </button>
              </td>
            </tr>
          ))}

          <tr>
            <td colSpan="4">
              <strong>Total Users</strong>
            </td>

            <td>{totalUsers}</td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}

export default AdminDashboard;
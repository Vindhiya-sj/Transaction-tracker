import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const [showMenu, setShowMenu] = useState(false);
    const [transactions, setTransactions] = useState([]);

    // LOAD TRANSACTIONS
    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/transaction/transactions",
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            console.log(res.data);

            // Ensure transactions is always an array
            setTransactions(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.log(err);
            setTransactions([]);
        }
    };

    // DELETE TRANSACTION
    const handleDelete = async (_id) => {
        try {
            await axios.delete(
                `http://localhost:5000/api/transaction/delete-transaction/${_id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                }
            );

            alert("Transaction Deleted Successfully");
            fetchTransactions();
        } catch (err) {
            console.log(err);
            alert("Failed to Delete Transaction");
        }
    };

    // LOGOUT
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("currentUser");
        navigate("/login");
    };

    return (
        <div className="dashboard-container">

            {/* NAVBAR */}
            <nav className="navbar">
                <h2 className="logo">Finance Dashboard</h2>

                <div className="profile-wrapper">
                    <div
                        className="profile-section"
                        onClick={() => setShowMenu(!showMenu)}
                    >
                        <img
                            src="https://i.pravatar.cc/300"
                            alt="Profile"
                            className="profile-img"
                        />
                        <span>U</span>
                    </div>

                    {showMenu && (
                        <div className="dropdown-menu">
                            <p
                                className="menu-item"
                                onClick={() => navigate("/profile")}
                            >
                                Profile
                            </p>

                            <p
                                className="menu-item logout"
                                onClick={handleLogout}
                            >
                                Logout
                            </p>
                        </div>
                    )}
                </div>
            </nav>

            {/* TRANSACTIONS */}
            <div className="transaction-container">
                <h2 className="transaction-title">Transactions</h2>

                <button
                    className="add-transaction-btn"
                    onClick={() => navigate("/addtransaction")}
                >
                    + Add Transaction
                </button>

                <table>
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Notes</th>
                            <th>Delete</th>
                            <th>Edit</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions && transactions.length > 0 ? (
                            transactions.map((item) => (
                                <tr key={item._id}>
                                    <td
                                        className={
                                            item.type === "credit"
                                                ? "credit"
                                                : "debit"
                                        }
                                    >
                                        {item.type}
                                    </td>

                                    <td>Rs. {item.amount}</td>

                                    <td>{item.notes}</td>

                                    <td>
                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(item._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>

                                    <td>
                                        <button
                                            className="edit-btn"
                                            onClick={() =>
                                                navigate(`/edit/${item._id}`)
                                            }
                                        >
                                            Edit
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="no-data">
                                    No Transactions Available
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Dashboard;
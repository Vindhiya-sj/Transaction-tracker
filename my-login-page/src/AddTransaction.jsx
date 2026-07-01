import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddTransaction.css";

function AddTransaction() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        type: "",
        amount: "",
        notes: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const currentUser =
                localStorage.getItem("currentUser");

            const newTransaction = {

                type: formData.type,

                amount: Number(formData.amount),

                notes: formData.notes,

                user: currentUser
            };

            await axios.post(
                "http://localhost:5000/api/transaction/add-transaction",
                newTransaction,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );
            alert("Transaction Added Successfully");

            navigate("/dashboard");

        } catch (err) {

            console.log(err);

            alert("Failed To Add Transaction");
        }
    };

    return (

        <div className="add-container">

            <form
                className="add-form"
                onSubmit={handleSubmit}
            >

                <h2>Add Transaction</h2>

                <select
                    name="type"
                    onChange={handleChange}
                    required
                >
                    <option value="">
                        Select Type
                    </option>

                    <option value="credit">
                        Credit
                    </option>

                    <option value="debit">
                        Debit
                    </option>
                </select>

                <input
                    type="number"
                    name="amount"
                    placeholder="Enter Amount"
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="notes"
                    placeholder="Enter Notes"
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Add Transaction
                </button>

            </form>

        </div>
    );
}

export default AddTransaction;
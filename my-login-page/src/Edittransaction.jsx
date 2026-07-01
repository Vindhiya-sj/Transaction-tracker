import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditTransaction() {

    const { _id } = useParams();

console.log(_id);

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        type: "",
        amount: "",
        notes: ""
    });

    useEffect(() => {
        fetchTransaction();
    }, []);

    const fetchTransaction = async () => {
        try {

            const res = await axios.put(
    `http://localhost:5000/api/transaction/update-transaction/${_id}`,
    formData,
    {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    }
);

            setFormData({
                type: res.data.type || "",
                amount: res.data.amount || "",
                notes: res.data.notes || ""
            });

        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {

            await axios.put(
                `http://localhost:5000/api/transaction/update-transaction/${_id}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            alert("Updated Successfully");
            navigate("/dashboard");

        } catch (err) {
            console.log(err);
            alert("Update Failed");
        }
    };

    return (
        <div className="add-container">

            <form className="add-form" onSubmit={handleUpdate}>

                <h2>Edit Transaction</h2>

                <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Type</option>
                    <option value="credit">Credit</option>
                    <option value="debit">Debit</option>
                </select>

                <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Update Transaction
                </button>

            </form>

        </div>
    );
}

export default EditTransaction;
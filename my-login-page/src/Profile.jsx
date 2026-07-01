import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    useEffect(() => {

        fetchUser();

    }, []);

    const fetchUser = async () => {

        try {

            const currentUser =
                localStorage.getItem("currentUser");

            const res = await axios.get(
                `http://localhost:5000/user/${currentUser}`
            );

            setFormData({
                name: res.data.name,
                email: res.data.email,
                password: res.data.password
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

            const currentUser =
                localStorage.getItem("currentUser");

            await axios.put(
                `http://localhost:5000/update-user/${currentUser}`,
                formData
            );

            localStorage.setItem(
                "currentUser",
                formData.email
            );

            alert("Profile Updated Successfully");

            navigate("/dashboard");

        } catch (err) {

            console.log(err);

            alert("Update Failed");
        }
    };

    return (

        <div className="add-container">

            <form
                className="add-form"
                onSubmit={handleUpdate}
            >

                <h2>Profile</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={formData.name}
                    onChange={handleChange}
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <button type="submit">
                    Save Changes
                </button>

            </form>

        </div>
    );
}

export default Profile; 
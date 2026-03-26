import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import ToastContext from "../context/ToastContext";

const CreateContact = () => {
  const { user } = useContext(AuthContext);
  const { toast } = useContext(ToastContext);

  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const navigate = useNavigate();

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setUserDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    console.log("Sending Data:", userDetails);

    try {
      const token = localStorage.getItem("token");

      // ✅ check token
      if (!token) {
        toast.error("Please login first!");
        return navigate("/login");
      }

      // ✅ FINAL API CALL (NO PROXY ISSUE)
      const res = await fetch(
        "http://localhost:5000/api/contact/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(userDetails),
        }
      );

      const result = await res.json();

      console.log("Status:", res.status);
      console.log("Result:", result);

      // ✅ success
      if (res.status === 201) {
        toast.success(`Contact [${userDetails.name}] created`);

        setUserDetails({
          name: "",
          email: "",
          phone: "",
        });

        navigate("/mycontacts");
      } else {
        toast.error(result.error || "Failed to create contact");
      }
    } catch (err) {
      console.log("ERROR:", err);
      toast.error("Server not responding");
    }
  };

  return (
    <>
      <h2>Create your contact</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label mt-4">Name Of Person</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={userDetails.name}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label mt-4">Email Of Person</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={userDetails.email}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label mt-4">
            Phone Number Of Person
          </label>
          <input
            type="number"
            className="form-control"
            name="phone"
            value={userDetails.phone}
            onChange={handleInputChange}
            required
          />
        </div>

        <input
          type="submit"
          value="Add Contact"
          className="btn btn-info my-2"
        />
      </form>
    </>
  );
};

export default CreateContact;
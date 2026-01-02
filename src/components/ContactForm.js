import React, { useState } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL;

export default function ContactForm({ fetchContacts }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    let err = {};

    if (!form.name.trim()) err.name = "Name is required";
    if (!form.phone.trim()) err.phone = "Phone is required";

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      err.email = "Invalid email address";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error while typing
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await axios.post(API, form);
      setSuccess("Contact saved successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });
      fetchContacts();
    } catch (err) {
      console.error(err);
    }
  };

  //PURE boolean check (NO state update here)
  const isFormInvalid =
    !form.name.trim() ||
    !form.phone.trim() ||
    (form.email && !/^\S+@\S+\.\S+$/.test(form.email));

  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit}>
      <h5>Add Contact</h5>

      <input
        className="form-control mb-2"
        placeholder="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />
      {errors.name && <small className="text-danger">{errors.name}</small>}

      <input
        className="form-control mb-2"
        placeholder="Email"
        name="email"
        value={form.email}
        onChange={handleChange}
      />
      {errors.email && <small className="text-danger">{errors.email}</small>}

      <input
        className="form-control mb-2"
        placeholder="Phone"
        name="phone"
        value={form.phone}
        onChange={handleChange}
      />
      {errors.phone && <small className="text-danger">{errors.phone}</small>}

      <textarea
        className="form-control mb-2"
        placeholder="Message (optional)"
        name="message"
        value={form.message}
        onChange={handleChange}
      />

      <button className="btn btn-primary w-100 mt-2" disabled={isFormInvalid}>
        Save Contact
      </button>

      {success && <p className="text-success mt-2">{success}</p>}
    </form>
  );
}

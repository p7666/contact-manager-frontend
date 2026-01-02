import React, { useEffect, useState } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const API = process.env.REACT_APP_API_URL;

function App() {
  const [contacts, setContacts] = useState([]);

  const fetchContacts = async () => {
    const res = await axios.get(API);
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="app-bg">
      <div className="container py-5">
        <div className="text-center mb-4">
          <h1 className="fw-bold text-primary">📇 Contact Manager</h1>
          <p className="text-muted">
            Simple MERN-based contact management system
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-6">
            <ContactForm fetchContacts={fetchContacts} />
          </div>
        </div>

        <div className="row mt-5">
          <div className="col">
            <ContactList contacts={contacts} fetchContacts={fetchContacts} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";
import axios from "axios";

const API = process.env.REACT_APP_API_URL;

export default function ContactList({ contacts, fetchContacts }) {
  const [confirmId, setConfirmId] = useState(null);

  const handleDelete = async id => {
    await axios.delete(`${API}/${id}`);
    setConfirmId(null);
    fetchContacts();
  };

  return (
    <div className="card shadow border-0 p-3 mt-4">
      <h4 className="mb-3 text-secondary">Saved Contacts</h4>

      {contacts.length === 0 ? (
        <p className="text-muted">No contacts available</p>
      ) : (
        <>
          {/* ✅ DESKTOP TABLE */}
          <div className="d-none d-md-block">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th style={{ width: "200px" }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map(contact => (
                  <tr key={contact._id}>
                    <td>{contact.name}</td>
                    <td>{contact.email || "-"}</td>
                    <td>{contact.phone}</td>
                    <td>
                      {confirmId === contact._id ? (
                        <div className="d-flex align-items-center gap-2">
                          <span className="text-danger fw-semibold">
                            Are you sure?
                          </span>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(contact._id)}
                          >
                            Yes
                          </button>
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => setConfirmId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => setConfirmId(contact._id)}
                        >
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ✅ MOBILE CARD VIEW */}
          <div className="d-md-none">
            {contacts.map(contact => (
              <div key={contact._id} className="border rounded p-3 mb-3">
                <p className="mb-1">
                  <strong>Name:</strong> {contact.name}
                </p>
                <p className="mb-1">
                  <strong>Email:</strong> {contact.email || "-"}
                </p>
                <p className="mb-2">
                  <strong>Phone:</strong> {contact.phone}
                </p>

                {confirmId === contact._id ? (
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(contact._id)}
                    >
                      Yes
                    </button>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => setConfirmId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => setConfirmId(contact._id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

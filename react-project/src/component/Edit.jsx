import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import "../component/edit.css"
import { toast } from 'react-toastify';

const Edit = () => {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [address, setAddress] = useState("");
  const [company, setCompany] = useState("");

  const { userid } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:8080/users/${userid}`)
      .then((res) => {
        const user = res.data;
        setName(user.name);
        setId(user.id);
        setPhone(user.phone);
        setEmail(user.email);
        setWebsite(user.website);
        setAddress(user.address);
        setCompany(user.company);
      })
      .catch((err) => console.error("Error fetching user:", err));
  }, [userid]);

  const editData = (e) => {
    e.preventDefault();
    const payload = {
      name,
      id,
      phone,
      email,
      website,
      address,
      company
    };

    axios.put(`http://localhost:8080/users/${userid}`, payload)
      .then(() => {
        toast.success("Data Edited Successfully");
        navigate('/');
      })
      .catch(() => {
        toast.error("Error editing user");
      });
  };

  return (
    <div className="login-box">
      <form onSubmit={editData}>
        <div className="user-box">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <label>Name</label>
        </div>

        <div className="user-box">
          <input
            type="number"
            value={id}
            onChange={(e) => setId(e.target.value)}
            required
          />
          <label>Id</label>
        </div>

        <div className="user-box">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
          <label>Phone</label>
        </div>

        <div className="user-box">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <label>Email</label>
        </div>

        <div className="user-box">
          <input
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            required
          />
          <label>Website</label>
        </div>

        <div className="user-box">
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
          <label>Address</label>
        </div>

        <div className="user-box">
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />
          <label>Company</label>
        </div>

        <center>
          <button type="submit" className="btn-submit">
            SUBMIT
          </button>
        </center>
      </form>
    </div>
  )
}

export default Edit;

import React, { useEffect, useState } from 'react'
import "../component/home.css"
import { FaPhoneVolume } from "react-icons/fa6";
import { IoMdMailUnread } from "react-icons/io";
import { FaHome } from "react-icons/fa";
import { BsBrowserChrome } from "react-icons/bs";
import { PiBuildingOffice } from "react-icons/pi";
import { Link } from "react-router-dom"
import axios from "axios"
import { toast } from 'react-toastify';

const Home = () => {
  const [state, setState] = useState([]);

  useEffect(() => {
    const fun = async () => {
      try {
        let result = await axios.get("http://localhost:8080/users");
        setState(result.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };
    fun();
  }, []);

  const deleteData = (id) => {
    axios.delete(`http://localhost:8080/users/${id}`)
      .then(() => {
        toast.info("Deleted successfully");
        setState(state.filter((user) => user.id !== id)); // update state directly
      })
      .catch(() => {
        toast.error("Error deleting user");
      });
  };

  return (
    <>
      <div className='top-button' style={{ textAlign: "center", marginBottom: "20px" }}>
        <Link to="/create">
          <button
            className="btn btn-primary"
            style={{
              width: "290px",
              height: "80px",
              marginBottom: "15px",
              borderRadius: "30px",
            }}
          >
            Create
          </button>
        </Link>
      </div>

      <div className="container1">
        {state.map((val) => (
          <div className="card" key={val.id}>
            <img
              src={`https://api.dicebear.com/9.x/lorelei/svg?seed=${val.username || val.name}`}
              alt={val.name}
              style={{ height:"200px", width: "200px", borderRadius: "80%", marginBottom: "10px",display: "block",margin:"0 auto" }}
            />

            <div className="container">
              <h2>{val.name}</h2>
              <h2>Id: {val.id}</h2>
              <h4>
                <IoMdMailUnread className="icon" /> Gmail: {val.email}
              </h4>
              <h4>
                <FaPhoneVolume className="icon" /> Phone No: {val.phone}
              </h4>
              <h4>
                <BsBrowserChrome className="icon" /> Website: {val.website}
              </h4>
              <h4>
                <FaHome className="icon" /> Address: {val.address?.city || val.address}
              </h4>
              <h4>
                <PiBuildingOffice className="icon" /> Company: {val.company?.name || val.company}
              </h4>
            </div>

            <div className="con1">
              <Link to={`/edit/${val.id}`}>
                <button className="btn btn-secondary">Edit</button>
              </Link>
              <button
                className="btn btn-danger"
                onClick={() => deleteData(val.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default Home;

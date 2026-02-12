import axios from 'axios';
import './App.css';
import { useState,useEffect} from 'react';   
function App() {

  let [data,setData] = useState([]);
  
useEffect(()=>{
  axios.get('http://localhost:5000/signup')
  .then((response)=>{
    setData(response.data);
  })
  .catch((error)=>{
    console.log(error);
  });
},[])

let handleSubmit = (e)=>{
  e.preventDefault();

  let user_id=document.getElementById('user_id').value;
  let name=document.getElementById('name').value;
  let email=document.getElementById('email').value;
  let password=document.getElementById('password').value;
  let contact=document.getElementById('contact').value;

  let payload = {
    user_id,
    name,
    email,
    password,
    contact
  }

  axios.post('http://localhost:5000/signup',payload)
  .then((response)=>{
    setTimeout(()=>{
      window.location.reload();
    },2000);
  })
  .catch((error)=>{
    console.log(error);
  })
}
  return (
  <div className="container-fluid min-vh-100 bg-light py-5">
    <div className="container">
      <div className="row g-4">

        <div className="col-lg-12">
          <div className="card border-0 shadow rounded-4">
            <div className="card-body p-4">
              <h4 className="text-center mb-4 fw-bold text-primary">
                Create Account
              </h4>

              <form onSubmit={handleSubmit}>

  <div className="mb-3">
    <label htmlFor="user_id" className="form-label fw-semibold">
      User ID
    </label>
    <input 
      type="text" 
      id="user_id" 
      className="form-control" 
      placeholder="Enter User ID" 
      required 
    />
  </div>

  <div className="mb-3">
    <label htmlFor="name" className="form-label fw-semibold">
      Full Name
    </label>
    <input 
      type="text" 
      id="name" 
      className="form-control" 
      placeholder="Enter your name" 
      required 
    />
  </div>

  <div className="mb-3">
    <label htmlFor="email" className="form-label fw-semibold">
      Email Address
    </label>
    <input 
      type="email" 
      id="email" 
      className="form-control" 
      placeholder="Enter email" 
      required 
    />
  </div>

  <div className="mb-3">
    <label htmlFor="password" className="form-label fw-semibold">
      Password
    </label>
    <input 
      type="password" 
      id="password" 
      className="form-control" 
      placeholder="Enter password" 
      required 
    />
  </div>

  <div className="mb-4">
    <label htmlFor="contact" className="form-label fw-semibold">
      Contact Number
    </label>
    <input 
      type="text" 
      id="contact" 
      className="form-control" 
      placeholder="Enter contact number" 
      required 
    />
  </div>

  <button 
    type="submit" 
    className="btn btn-primary w-100 py-2 fw-semibold rounded-pill"
  >
    Register
  </button>

</form>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - TABLE */}
        <div className="col-lg-8">
          <div className="card border-0 shadow rounded-4">
            <div className="card-body p-4">
              <h4 className="mb-4 fw-bold text-secondary">
                Registered Users
              </h4>

              <div className="table-responsive">
                <table className="table align-middle table-hover">
                  <thead className="table-primary">
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Contact</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.length > 0 ? (
                      data.map((user) => (
                        <tr key={user.user_id}>
                          <td className="fw-semibold">{user.name}</td>
                          <td>{user.email}</td>
                          <td>{user.contact}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="3" className="text-center text-muted">
                          No users registered yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
);
}

export default App;


// import React, { useState } from 'react'
// import { MDBBtn, MDBContainer, MDBRow, MDBCol, MDBInput } from 'mdb-react-ui-kit';
// import { useNavigate } from 'react-router-dom';
// import Loginjs from './Login';
// import "./Login-style.css"
// const Login = () => {
//   const [email, setemail] = useState("");
//   const [pass, setpass] = useState("");


//   const navigate = useNavigate();


//   const handlerAlert = () => {
//     if (!email || !pass) Loginjs("Validation Error", "Email And Password Required", "error")
//     else {
//       Loginjs("Login Success", "You are login in Sucess", "success")
//       const obj = { email, pass }
//       console.log(obj)
//       setemail("")
//       setpass("")
//       localStorage.setItem("UserAuthenticated", JSON.stringify(true));
//       navigate('/');
//     }
//   }

//   return (
//     <div>
//       <MDBContainer className="my-5 gradient-form">

//         <MDBRow>

//           <MDBCol col='6' className="mb-5">
//             <div className="d-flex flex-column ms-5">

//               <div className="text-center">
//                 <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/lotus.webp"
//                   style={{ width: '185px' }} alt="logo" />
//                 <h4 className="mt-1 mb-5 pb-1">We are The Lotus Team</h4>
//               </div>

//               <p>Please login to your account</p>


//               <MDBInput wrapperClass='mb-4' label='Email address' id='form1' type='email'
//                 value={email}
//                 onChange={(e) => {
//                   setemail(e.target.value);
//                 }}
//               />
//               <MDBInput wrapperClass='mb-4' label='Password' id='form2' type='password'
//                 value={pass}
//                 onChange={(a) => {
//                   setpass(a.target.value);
//                 }}

//               />




//               < div className="text-center pt-1 mb-5 pb-1" >
//                 <MDBBtn
//                   className="mb-4 w-100 gradient-custom-2"
//                   onClick={() => handlerAlert()}
//                 >Sign in</MDBBtn>
//                 <a className="text-muted" href="#!">Forgot password?</a>
//               </div>

//               <div className="d-flex flex-row align-items-center justify-content-center pb-4 mb-4">
//                 <p className="mb-0">Don't have an account?</p>
//                 <MDBBtn outline className='mx-2' color='danger'>
//                   Danger
//                 </MDBBtn>
//               </div>

//             </div>

//           </MDBCol>

//           <MDBCol col='6' className="mb-5">
//             <div className="d-flex flex-column  justify-content-center gradient-custom-2 h-100 mb-4">

//               <div className="text-white px-3 py-4 p-md-5 mx-md-4">
//                 <h4 className="mb-4">We are more than just a company</h4>
//                 <p className="small mb-0">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod
//                   tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
//                   exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
//                 </p>
//               </div>

//             </div>

//           </MDBCol>

//         </MDBRow>

//       </MDBContainer >
//     </div>
//   );
// };

// export default Login;




// import React from 'react'
// import { useNavigate } from 'react-router-dom';
// import Mheader from '../../compuntes/Mheader';

// const Login = () => {
//   const navigate = useNavigate();

//   const handlerAlert = () => {
//     localStorage.setItem("UserAuthenticated", JSON.stringify(true));
//     navigate('/');
//   }

//   return (
//     <div>

//       <Mheader id={"Login"} />
//       <button onClick={handlerAlert}> login</button>
//     </div>
//   );
// };

// export default Login;




import Loginjs from './Login';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Login-style.css"

const Login = () => {
  const [user, setUser] = useState('Ayesha Khan');
  const [role, setRole] = useState('Both');
  const [email, setemail] = useState("");
  const [pass, setpass] = useState("");

  const navigate = useNavigate();

  const handlerAlert = () => {
    if (!email || !pass) Loginjs("Validation Error", "Email And Password Required", "error")
    else {
      Loginjs("Login Success", "You are login in Sucess", "success")
      const obj = { email, pass }
      console.log(obj)
      setemail("")
      setpass("")
      localStorage.setItem("UserAuthenticated", JSON.stringify(true));
      navigate('/');
    }
  }

  return (
    <div className="main-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo-section">
          <div className="logo-icon">H</div>
          <span className="logo-text">HelpHub AI</span>
        </div>
        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">Leaderboard</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="hero-section">
        <div className="card-container">

          {/* Left Dark Card */}
          <div className="dark-card">
            <p className="subtitle">COMMUNITY ACCESS</p>
            <h1>Enter the support network.</h1>
            <p className="description">
              Choose a demo identity, set your role, and jump into a multi-page product
              flow designed for asking, offering, and tracking help with a premium interface.
            </p>
            <ul className="feature-list">
              <li>Role-based entry for Need Help, Can Help, or Both</li>
              <li>Direct path into dashboard, requests, AI Center, and community feed</li>
              <li>Persistent demo session powered by LocalStorage</li>
            </ul>
          </div>

          {/* Right Login Card */}
          <div className="login-card">
            <p className="login-subtitle">LOGIN / SIGNUP</p>
            <h2>Authenticate your community profile</h2>

            <div className="form-group">
              <label>Select demo user</label>
              <select value={user} onChange={(e) => setUser(e.target.value)}>
                <option>Hussain</option>
                <option>John Doe</option>
              </select>
            </div>

            <div className="form-group">
              <label>Role selection</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option>Both</option>
                <option>Need Help</option>
                <option>Can Help</option>
              </select>
            </div>

            <div className="input-row">
              <div className="form-group">
                <label>Email</label>
                <input type="email" 
                 value={email}
                onChange={(e) => {
                  setemail(e.target.value);
                }}
                 />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password"  
                 value={pass}
                onChange={(a) => {
                  setpass(a.target.value);
                }}
/>
              </div>
            </div>

            <button className="submit-btn" onClick={handlerAlert }>Continue to dashboard</button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Login;
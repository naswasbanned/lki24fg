import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  
  useEffect(() => {
      const token = sessionStorage.getItem('token')
      if(token) {
        return navigate('/home')
      }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = {
      username: username,
      password: password,
    };

    const res = await axios.post('http://10.20.253.11:8000/api/v1/auth/login', body)
    if(res.data.message == 'Login success'){
        sessionStorage.setItem('token', res.data.token)
        sessionStorage.setItem('userData', res.data.user.username)
        return navigate('/home')
    }
   
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
        <div className="container">
          <a className="navbar-brand m-auto" href="index.html">
            Facegram
          </a>
        </div>
      </nav>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card">
              <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                <h5 className="mb-0">Login</h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-2">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      name="username"
                      onChange={(e) => (setUsername(e.target.value))}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      onChange={(e) => (setPassword(e.target.value))}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Login
                  </button>
                </form>
              </div>
            </div>

            <div className="text-center mt-4">
              Don't have account? <a href="register.html">Register</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;

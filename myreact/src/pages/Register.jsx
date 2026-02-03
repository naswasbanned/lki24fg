import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem('token');
        if(token) {
            return navigate('/home')
        }
    }, [navigate])

    const [fullname, setFullName] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [bio, setBio] = useState("")
    const [isPrivate, setIsPrivate] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        const body = {
            full_name: fullname,
            username: username,
            password: password,
            bio: bio,
            is_private: isPrivate
        }

        axios.post('http://localhost:8000/api/v1/auth/register', body)
        .then(res => {
            if (!res.data.errors){
                sessionStorage.setItem('token', res.data.token)
                sessionStorage.setItem('userData', JSON.stringify(res.data.user))
                return navigate('/home')
            } else {
                alert('invalid register!')
            }
        })
    }

  return (
    <>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card">
              <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                <h5 className="mb-0">Register</h5>
              </div>
              <div className="card-body">
                <form method="post" onSubmit={handleSubmit}>
                  <div className="mb-2">
                    <label htmlFor="full_name">Full Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="full_name"
                      name="full_name"
                      onChange={(e) => {setFullName(e.target.value)}}
                    />
                  </div>

                  <div className="mb-2">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      name="username"
                      onChange={(e) => {setUsername(e.target.value)}}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      onChange={(e) => {setPassword(e.target.value)}}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      name="bio"
                      id="bio"
                      cols="30"
                      rows="3"
                      className="form-control"
                      onChange={(e) => {setBio(e.target.value)}}
                    ></textarea>
                  </div>

                  <div className="mb-3 d-flex align-items-center gap-2">
                    <input type="checkbox" id="is_private" name="is_private" onChange={(e) => {setIsPrivate(!isPrivate)}} />
                    <label htmlFor="is_private">Private Account</label>
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Register
                  </button>
                </form>
              </div>
            </div>

            <div className="text-center mt-4">
              Already have an account? <a href="/login">Login</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register
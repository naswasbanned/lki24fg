import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const token = sessionStorage.getItem("token");
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [user, setUser] = useState([]);

  const fetchPost = async () => {
    const res = await axios.get("http://localhost:8000/api/v1/posts", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setList(res.data.posts);
  };

  const fetchUser = async () => {
    const res = await axios.get("http://localhost:8000/api/v1/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setUser(res.data.users);
  };

  useEffect(() => {
    fetchPost();
  }, []);

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="row justify-content-between">
          <div className="col-md-8">
            <h5 className="mb-3">News Feed</h5>
            {list.map((item, index) => {
              return (
                <div className="card mb-4" key={index}>
                  <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                    <h6 className="mb-0">{item.users.username}</h6>
                    <small className="text-muted">{item.created_at}</small>
                  </div>
                  <div className="card-body">
                    <div className="card-images mb-2">
                      {item.attachments.map((item, index) => {
                        return (
                          <img
                            src={item.storage_path}
                            alt="image"
                            className="w-100"
                            key={index}
                          />
                        );
                      })}
                    </div>
                    <p className="mb-0 text-muted">
                      <b>
                        <a href="user-profile.html">{item.users.username}</a>
                      </b>{" "}
                      {item.caption}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="col-md-4">
            <div className="request-follow mb-4">
              <h6 className="mb-3">Follow Requests</h6>
              <div className="request-follow-list">
                <div className="card mb-2">
                  <div className="card-body d-flex align-items-center justify-content-between p-2">
                    <a href="user-profile-private.html">@laychristian92</a>
                    <a href="" className="btn btn-primary btn-sm">
                      Confirm
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="explore-people">
              <h6 className="mb-3">Explore People</h6>
              <div className="explore-people-list">
                {user.map((item, index) => {
                  return (
                    <div className="card mb-2" key={index}>
                      <div className="card-body p-2">
                        <a href={`/profile/${item.username}`}>@{item.username}</a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default Home;

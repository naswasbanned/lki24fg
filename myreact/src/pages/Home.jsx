import { useEffect, useState } from "react";
import Navbar from "../assets/components/Navbar";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
  const navigate = useNavigate();

  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [list, setList] = useState([]);
  const [users, setUsers] = useState([]);
  const token = sessionStorage.getItem("token");

  const formatDate = (dateString) => {
    const option = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, option);
  };

  const fetchPost = async () => {
    const res = await axios.get("http://localhost:8000/api/v1/posts", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setList(res.data.posts);
  };

  const fetchUser = async () => {
    const user = await axios.get("http://localhost:8000/api/v1/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setUsers(user.data.users);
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
                <>
                  <div className="card mb-4" key={index}>
                    <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                      <h6 className="mb-0">{item.user.username}</h6>
                      <small className="text-muted">
                        {formatDate(item.created_at)}
                      </small>
                    </div>
                    <div className="card-body">
                      <div className="card-images mb-2">
                        {item.attachments.map((item, index) => {
                          return (
                            <img
                              key={index}
                              src={item.storage_path}
                              alt="image"
                              className="w-100"
                            />
                          );
                        })}
                      </div>
                      <p className="mb-0 text-muted">
                        <b>
                          <a href={`/profile/${item.user.username}`}>{item.user.username}</a>
                        </b>{" "}
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </>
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
                {users.map((item, index) => {
                  return (
                    <>
                      <div className="card mb-2" key={index}>
                        <div className="card-body p-2">
                          <a href={`/profile/${item.username}`}>@{item.username}</a>
                        </div>
                      </div>
                    </>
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

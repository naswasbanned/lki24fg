import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("userData");
    navigate("/");
  };

  const userData = JSON.parse(sessionStorage.getItem("userData"));
  if (userData == null) {
    return navigate("/");
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
        <div className="container">
          <a className="navbar-brand" href="/">
            Facegram
          </a>
          <div className="navbar-nav">
            <a className="nav-link" href={`/profile/${userData.username}`}>
              {userData != null ? userData.username : "admin"}
            </a>
            <a
              className="nav-link"
              onClick={() => {
                logout();
              }}
            >
              Logout
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;

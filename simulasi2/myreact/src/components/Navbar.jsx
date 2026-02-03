import { useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate()
    const username = sessionStorage.getItem('userData');
    const handleLogout = () => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('userData');
        return navigate('/')
    }

  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
        <div className="container">
          <a className="navbar-brand" href="/home">
            Facegram
          </a>
          <div className="navbar-nav">
            <a className="nav-link" href={`/profile/${username}`}>
              @{username}
            </a>
            <a className="nav-link" onClick={handleLogout}>
              Logout
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
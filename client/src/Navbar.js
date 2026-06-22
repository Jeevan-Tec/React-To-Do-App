import { Link } from 'react-router-dom';
import "./Navbar.css"

function Navbar() {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-black bg-black sticky-top shadow">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Navbar</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent ">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link" to="/todo">Create Todo</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/Todo_list">Todo_list</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;

// components/Navbar.jsx
import { Link } from "react-router-dom";
import { formatNumber } from "../utils/formatNumber";

const Navbar = ({ isAuthenticated, handleLogout }) => {
  const total = 25000;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3 justify-content-between">
      <div>
        {/* Home */}
        <Link to="/" className="btn btn-outline-primary me-2">
          🍕 Home
        </Link>

        {isAuthenticated ? (
          <>
            {/* Profile */}
            <Link to="/profile" className="btn btn-outline-success me-2">
              🔓 Profile
            </Link>

            {/* Logout */}
            <button className="btn btn-outline-danger me-2" onClick={handleLogout}>
              🔒 Logout
            </button>
          </>
        ) : (
          <>
            {/* Login */}
            <Link to="/login" className="btn btn-outline-secondary me-2">
              🔐 Login
            </Link>

            {/* Register */}
            <Link to="/register" className="btn btn-outline-secondary me-2">
              📝 Register
            </Link>
          </>
        )}
      </div>

      {/* Carrito */}
      <Link to="/cart" className="btn btn-outline-warning">
        🛒 Total: ${formatNumber(total)}
      </Link>
    </nav>
  );
};

export default Navbar;



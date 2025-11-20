import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav style={{ background: "#eee", padding: "10px" }}>
      <h3 style={{ display: "inline-block", marginRight: "20px" }}>My App</h3>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}

export default Navbar;

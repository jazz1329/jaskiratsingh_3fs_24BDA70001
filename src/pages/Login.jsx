import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    localStorage.setItem("token", "JWT_SAMPLE_TOKEN");
    localStorage.setItem("role", "Administrator");
    localStorage.setItem("username", "Admin");

    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>JWT Authentication</h1>

        <p>Role Based Authentication Dashboard</p>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter Username"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              required
            />
          </div>

          <button className="login-btn">
            Login
          </button>

        </form>

        <div className="demo">
          <h3>Demo Credentials</h3>
          <p>Username: admin</p>
          <p>Password: admin123</p>
        </div>

      </div>
    </div>
  );
}

export default Login;
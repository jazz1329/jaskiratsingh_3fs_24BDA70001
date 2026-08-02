import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "Admin";
  const role = localStorage.getItem("role") || "Administrator";

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard">

      {/* Sidebar */}

      <aside className="sidebar">

        <h2>JWT ADMIN</h2>

        <ul className="menu">
          <li>🏠 Dashboard</li>
          <li>👤 My Profile</li>
          <li>📊 Analytics</li>
          <li>📈 Statistics</li>
          <li>👥 User Management</li>
          <li>🔐 Role Management</li>
          <li>📂 Projects</li>
          <li>📄 Reports</li>
          <li>💬 Messages</li>
          <li>🔔 Notifications</li>
          <li>⚙ Settings</li>
          <li onClick={logout}>🚪 Logout</li>
        </ul>

      </aside>

      {/* Main */}

      <main className="main">

        <div className="navbar">

          <div>
            <h2>JWT Authentication Dashboard</h2>
            <p>Welcome Back, {username}</p>
          </div>

          <button className="logout" onClick={logout}>
            Logout
          </button>

        </div>

        <div className="cards">

          <div className="card">
            <h3>Users</h3>
            <h1>248</h1>
            <p>Registered Users</p>
          </div>

          <div className="card">
            <h3>Role</h3>
            <h1>{role}</h1>
            <p>Current Access</p>
          </div>

          <div className="card">
            <h3>JWT</h3>
            <h1>VALID</h1>
            <p>Authentication Status</p>
          </div>

          <div className="card">
            <h3>Protected Routes</h3>
            <h1>18</h1>
            <p>Routes Secured</p>
          </div>

          <div className="card">
            <h3>API Requests</h3>
            <h1>1240</h1>
            <p>Today's Requests</p>
          </div>

          <div className="card">
            <h3>Session</h3>
            <h1>ACTIVE</h1>
            <p>User Logged In</p>
          </div>

        </div>

        <div className="info">

          <h2>User Details</h2>

          <table>

            <tbody>

              <tr>
                <td><b>Username</b></td>
                <td>{username}</td>
              </tr>

              <tr>
                <td><b>Email</b></td>
                <td>admin@jwt.com</td>
              </tr>

              <tr>
                <td><b>Department</b></td>
                <td>IT Administration</td>
              </tr>

              <tr>
                <td><b>Role</b></td>
                <td>{role}</td>
              </tr>

              <tr>
                <td><b>Access</b></td>
                <td>Full Administrator</td>
              </tr>

            </tbody>

          </table>

        </div>

        <div className="permission">

          <div className="permission-card">

            <h3>Admin Permissions</h3>

            <br />

            <p>✅ Create Users</p>
            <p>✅ Delete Users</p>
            <p>✅ Manage Roles</p>
            <p>✅ View Reports</p>
            <p>✅ Update Records</p>
            <p>✅ Manage Projects</p>

          </div>

          <div className="permission-card">

            <h3>Recent Activities</h3>

            <br />

            <p>🟢 Login Successful</p>
            <p>🟢 JWT Generated</p>
            <p>🟢 Role Verified</p>
            <p>🟢 Dashboard Loaded</p>
            <p>🟢 API Connected</p>
            <p>🟢 Session Active</p>

          </div>

        </div>

        <div className="activity">

          <h2>Latest Notifications</h2>

          <ul>
            <li>✔ New User Registered</li>
            <li>✔ Monthly Report Generated</li>
            <li>✔ Authentication Successful</li>
            <li>✔ JWT Token Refreshed</li>
            <li>✔ System Running Normally</li>
          </ul>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
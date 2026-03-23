import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {

  const navigate = useNavigate();

  const [role,setRole] = useState("user");

  const handleLogin = () => {

    localStorage.setItem("role",role);

    navigate("/dashboard");

  };

  return (
    <div className="login-container">

      <h2>Library ERP Login</h2>

      <input type="text" placeholder="Username" />

      <input type="password" placeholder="Password" />

      <div>
        <label>
          <input
            type="radio"
            value="admin"
            checked={role==="admin"}
            onChange={(e)=>setRole(e.target.value)}
          />
          Admin
        </label>

        <label>
          <input
            type="radio"
            value="user"
            checked={role==="user"}
            onChange={(e)=>setRole(e.target.value)}
          />
          User
        </label>
      </div>

      <button onClick={handleLogin}>Login</button>

    </div>
  );
}

export default Login;
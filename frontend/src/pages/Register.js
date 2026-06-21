import { useState } from "react";
import API from "../services/api";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      const res = await API.post("/auth/register", {
        email,
        password,
      });

      alert("Registration Successful");
      console.log(res.data);
    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div>
      <h1>Register</h1>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={register}>
        Register
      </button>
    </div>
  );
}

export default Register;
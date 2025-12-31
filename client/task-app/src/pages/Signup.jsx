import { useState } from "react";
import { signupUser } from "../api/authApi";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");     // ✅ FIX
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const submitHandler = async (e) => {
  e.preventDefault();
  try {
  await signupUser({ name, email, password });
  navigate("/login");
} catch (err) {
  alert(err.response?.data?.message || "Signup failed");
}
};

  return (
    <form className="auth-form" onSubmit={submitHandler}>
      <h2>Sign Up</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button>Register</button>
    </form>
  );
};

export default Signup;

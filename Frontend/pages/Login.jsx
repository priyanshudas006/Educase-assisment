import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const handleLogin = () => {
    const user = { email, password };
    localStorage.setItem("user", JSON.stringify(user));
    nav("/profile");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">
        Signin to your PopX account
      </h2>

      <Input label="Email Address" value={email} setValue={setEmail} />
      <Input label="Password" type="password" value={password} setValue={setPassword} />

      <Button
        text="Login"
        onClick={handleLogin}
        disabled={!email || !password}
      />
    </div>
  );
};

export default Login;
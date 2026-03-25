import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";

const Signup = () => {
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [isAgency, setIsAgency] = useState("yes");

  const handleSignup = () => {
    const user = { name, phone, email, password, company, isAgency };
    localStorage.setItem("user", JSON.stringify(user));
    nav("/profile");
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Create your PopX account</h2>

      <Input label="Full Name*" value={name} setValue={setName} />
      <Input label="Phone number*" value={phone} setValue={setPhone} />
      <Input label="Email address*" value={email} setValue={setEmail} />
      <Input label="Password*" type="password" value={password} setValue={setPassword} />
      <Input label="Company name" value={company} setValue={setCompany} />

      <div className="mb-4">
        <p className="text-sm mb-1">Are you an Agency?</p>
        <div className="flex gap-4">
          <label>
            <input
              type="radio"
              value="yes"
              checked={isAgency === "yes"}
              onChange={(e) => setIsAgency(e.target.value)}
            /> Yes
          </label>
          <label>
            <input
              type="radio"
              value="no"
              checked={isAgency === "no"}
              onChange={(e) => setIsAgency(e.target.value)}
            /> No
          </label>
        </div>
      </div>

      <Button
        text="Create Account"
        onClick={handleSignup}
        disabled={!name || !phone || !email || !password}
      />
    </div>
  );
};

export default Signup;
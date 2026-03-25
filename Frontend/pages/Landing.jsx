import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const Landing = () => {
  const nav = useNavigate();

  return (
    <div className="min-h-[620px] flex flex-col">
      <div className="flex-1" />

      <h2 className="text-2xl font-semibold text-[#111827] mb-2">
        Welcome to PopX
      </h2>
      <p className="text-[#6B7280] mb-8 leading-relaxed">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <div className="space-y-3">
        <Button text="Create Account" onClick={() => nav("/signup")} />
        <Button
          text="Already Registered? Login"
          variant="secondary"
          onClick={() => nav("/login")}
        />
      </div>
    </div>
  );
};

export default Landing;

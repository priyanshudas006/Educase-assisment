const Input = ({ label, value, setValue, type = "text" }) => {
  return (
    <div className="mb-4">
      <label className="text-sm text-purple-600">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full border rounded-md p-2 mt-1 outline-none focus:ring-2 focus:ring-purple-400"
      />
    </div>
  );
};

export default Input;
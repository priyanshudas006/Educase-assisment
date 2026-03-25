const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Account Settings</h2>

      <div className="flex items-center gap-3 mb-4">
        <img
          src="https://i.pravatar.cc/100"
          alt="avatar"
          className="w-12 h-12 rounded-full"
        />
        <div>
          <p className="font-semibold">{user?.name || "User"}</p>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
      </div>

      <p className="text-gray-500 text-sm">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed diam nonummy eirmod tempor.
      </p>
    </div>
  );
};

export default Profile;
import  { useContext } from "react";
import LoginContext from "./UserContext"; // ✅ use named import if exported that way

const Profile = () => {
  const { user } = useContext(LoginContext);

  return (
    <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
      <h2 className="text-xl font-semibold mb-4">Profile</h2>
      {user ? (
        <div>
          <p className="text-lg">
            Welcome, <span className="font-bold">{user.username}</span>
          </p>
        </div>
      ) : (
        <p className="text-lg text-gray-500">Please login to see your profile.</p>
      )}
    </div>
  );
};

export default Profile;

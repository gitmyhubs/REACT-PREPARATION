interface UserProfileProps {
  username: string;
  onLogout: () => void;
}

export default function UserProfile({ username, onLogout }: UserProfileProps) {
  return (
    <>
      <h1>User Profile</h1>

      <h2>Welcome, {username}!</h2>

      <button onClick={onLogout}>Logout</button>
    </>
  );
}

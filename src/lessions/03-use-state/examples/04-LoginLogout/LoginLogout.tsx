import { useState } from 'react';
import { useNavigate } from 'react-router';

import Login from './Login';
import UserProfile from './UserProfile';

export default function LoginLogout() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();

  function handleLogin(username: string) {
    setUsername(username);
  }

  function handleLogout() {
    setUsername('');
    navigate('/state/useState/login');
  }

  return username === '' ? (
    <Login onLogin={handleLogin} />
  ) : (
    <UserProfile username={username} onLogout={handleLogout} />
  );
}

import { useState } from 'react';

interface LoginProps {
  onLogin: (username: string) => void;
}
export default function Login({ onLogin }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  function handleLogin() {
    if (username === '' || password === '') {
      alert('Username and Password is Required');
      return;
    }
    onLogin(username);
  }
  return (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <h1>Login User</h1>
        <input
          type='text'
          placeholder='Username'
          style={{ height: '30px', width: '400px' }}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type='password'
          placeholder='Password'
          style={{ height: '30px', width: '400px' }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Login</button>
      </div>
    </>
  );
}

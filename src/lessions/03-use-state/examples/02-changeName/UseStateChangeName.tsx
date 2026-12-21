import { useState } from 'react';

export default function UseStateChangeName() {
  const [name, setName] = useState('Piyush');
  const [role, setRole] = useState('Developer');

  function ChangeRole() {
    if (role === 'Developer') {
      setRole('Designer');
    } else if (role === 'Designer') {
      setRole('Web Developer');
    } else if (role === 'Web Developer') {
      setRole('Frontend Developer');
    } else {
      setRole('Developer');
    }
  }
  return (
    <>
      <div>
        <h1>Changing name using useState</h1>
        <p>Click the button to change the name</p>
        <h2>{name}</h2>
        <button onClick={() => setName('John')}>Change Name</button>
      </div>

      <div>
        <h1>Changing Role using useState</h1>
        <p>Click the button Multiple times to change the roles</p>
        <h2>
          Hello, I am a... <span style={{ color: 'blue' }}>{role}</span>
        </h2>
        <br />
        <h1>Changing Role with multiple Color</h1>
        <h2>
          Hello, I am a...
          <span
            style={{
              color:
                role === 'Developer'
                  ? 'blue'
                  : role === 'Designer'
                    ? 'green'
                    : role === 'Web Developer'
                      ? 'orange'
                      : role === 'Frontend Developer'
                        ? 'red'
                        : 'grey',
            }}
          >
            {role}
          </span>
        </h2>

        <button onClick={ChangeRole}>Change Role</button>
      </div>
    </>
  );
}

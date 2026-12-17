import { useState } from 'react';

export default function SkillsUseState() {
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState<string>('');

  function addSkill() {
    if (newSkill === '') {
      return;
    }
    setSkills([...skills, newSkill]);
    setNewSkill('');
  }
  return (
    <>
      <div>
        <h1>Displaying Skills by using useState</h1>
        <br />
        <input
          type='text'
          placeholder='Enter a skill'
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          style={{
            width: '400px',
            height: '30px',
            borderRadius: '5px',
            padding: '5px',
          }}
        />
        <br />
        <button
          onClick={addSkill}
          style={{ background: 'lightblue', borderRadius: '5px' }}
        >
          Add Skill
        </button>
        <ul>
          {skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
    </>
  );
}

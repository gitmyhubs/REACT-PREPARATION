import DestructureEmployeeCard from './DestructureEmployeeCard';

export default function DestructureEmployeeList() {
  return (
    <div>
      <h1>Destructuring and Default Value in React</h1>
      <div className='employee-list'>
        <DestructureEmployeeCard
          name='Piyush'
          designation='Frontend Developer'
          department='IT & Software'
          location='Daltonganj'
          experience={5}
        />
        <DestructureEmployeeCard
          name='Rajesh'
          designation='Developer'
          department='IT & Software'
          location='Pune'
          experience={3}
        />
        <DestructureEmployeeCard
          name='Arvind'
          designation='Fullstack Developer'
          experience={6}
        />
        {/* 
        Here, department and location props are not provided.
        Therefore, their default values are displayed automatically.
        */}
      </div>
    </div>
  );
}

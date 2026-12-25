interface EmployeeCardProps {
  name: string;
  designation: string;
  department?: string;
  location?: string;
  experience: number;
}

export default function DestructureEmployeeCard({
  name,
  designation,
  department = 'General',
  location = 'Not Available',
  experience,
}: EmployeeCardProps) {
  return (
    <>
      <div className='employee-card'>
        <p>Name: {name}</p>
        <p>Designation: {designation}</p>
        <p>Department: {department}</p>
        <p>Location: {location}</p>
        <p>Experience: {experience}</p>
      </div>
    </>
  );
}

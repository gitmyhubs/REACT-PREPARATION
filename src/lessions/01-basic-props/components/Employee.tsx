export default function Employee(props) {
  return (
    <>
      <h2>Employee Details</h2>
      <div>
        <p>Name: {props.name}</p>
        <p>Age: {props.age}</p>
        <p>Position: {props.position}</p>
        <p>Department: {props.department}</p>
        <p>Salary: {props.salary}</p>
      </div>
    </>
  );
}

export default function Product(props) {
  return (
    <>
      <div>
        <p>Name: {props.name}</p>
        <p>Price: {props.price}</p>
        <p>Category: {props.category}</p>
        <p>Availability: {props.availability}</p>
      </div>
    </>
  );
}

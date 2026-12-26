interface ProductProps {
  name: string;
  price: number;
  category: string;
  availability?: boolean;
}

export default function TypeScriptPropsProduct(props: ProductProps) {
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>Price: {props.price}</p>
      <p>Category: {props.category}</p>
      <p>Availability: {props.availability ? 'In Stock' : 'Out of Stock'}</p>
    </div>
  );
}

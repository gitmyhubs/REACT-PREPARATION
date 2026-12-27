interface TernaryOperatorProps {
  name: string;
  price: number;
  description: string;
  availability: boolean;
}
export default function TernaryOperator({
  name,
  price,
  description,
  availability,
}: TernaryOperatorProps) {
  return (
    <>
      <div>
        <p>Name: {name}</p>
        <p>Price: {price}</p>
        <p>Description: {description}</p>
        <p>
          Availability:{' '}
          <span style={{ color: availability ? 'green' : 'red' }}>
            {availability ? 'In Stock' : 'Out of Stock'}
          </span>
        </p>
      </div>
    </>
  );
}

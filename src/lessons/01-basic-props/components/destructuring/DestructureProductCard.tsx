interface ProductCardProps {
  id: number;
  name: string;
  brand: string;
  price: number;
  category: string;
  availability: boolean;
  rating: number;
  discount?: number;
  specification: {
    processor: string;
    ram: string;
    storage: string;
  };
  features: string[];
}

export default function DestructureProductCard({
  id,
  name,
  brand,
  price,
  category,
  availability,
  rating,
  discount,
  specification,
  features,
}: ProductCardProps) {
  return (
    <div className='employee-card'>
      <p>Id: {id}</p>
      <p>Name: {name}</p>
      <p>Brand: {brand}</p>
      <p>Price: ₹{price}</p>
      <p>Category: {category}</p>
      <p>
        Availabilitty:
        <span
          style={{
            color: availability ? 'green' : 'red',
          }}
        >
          {availability ? 'In Stock' : 'Out of Stock'}
        </span>
      </p>
      <p>Rating: {rating}</p>
      <p>Discount: ₹{discount}</p>
      <p>Specification: {specification.processor}</p>
      <p>Features: {features}</p>
    </div>
  );
}

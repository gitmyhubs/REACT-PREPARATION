import TernaryOperator from './TernaryOperator';
export default function TernaryOperatorList() {
  return (
    <>
      <h1>Ternary Operator - Conditional Rendering</h1>
      <div>
        <h3>Product 01</h3>
        <TernaryOperator
          name='Asus TUF Gaming Laptop'
          price={50000}
          description='Gaming Laptop'
          availability={true}
        />
        <h3>Product 02</h3>
        <TernaryOperator
          name='HP Laptop'
          price={30000}
          description='Daily usage Laptop'
          availability={false}
        />
      </div>
    </>
  );
}

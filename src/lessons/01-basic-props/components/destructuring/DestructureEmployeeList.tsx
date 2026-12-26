import DestructureEmployeeCard from './DestructureEmployeeCard';
import DestructureProductCard from './DestructureProductCard';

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

      <h2>Product Details - Destructuring Practice</h2>
      <div className='employee-list'>
        <DestructureProductCard
          id={1}
          name='Asus Laptop'
          brand='Asus'
          price={50000}
          category='Laptop'
          availability={true}
          rating={5}
          discount={5000}
          specification={{
            processor: 'intel i5 processor',
            ram: '16GB',
            storage: '512GB SSD',
          }}
          features={[
            'Dedicated Graphic Card',
            'Gaming keyboard',
            'High performance processor',
          ]}
        />
        <DestructureProductCard
          id={2}
          name='HP Laptop'
          brand='HP'
          price={40000}
          category='Laptop'
          availability={false}
          rating={5}
          discount={4000}
          specification={{
            processor: 'intel i3 processor',
            ram: '8GB',
            storage: '512GB SSD',
          }}
          features={['Integrated Graphic Card', 'Normal Processor']}
        />
      </div>
    </div>
  );
}

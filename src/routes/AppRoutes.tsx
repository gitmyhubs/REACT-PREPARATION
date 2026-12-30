import { Navigate, Route, Routes } from 'react-router';
import SiteLayout from '../components/layout/SiteLayout';
import DestructureEmployeeList from '../lessons/01-basic-props/components/destructuring/DestructureEmployeeList';
import Employee from '../lessons/01-basic-props/components/Employee';
import Product from '../lessons/01-basic-props/components/Product';
import TypeScriptPropsProduct from '../lessons/02-typescript-props/components/TypeScriptPropsProduct';
import Counter from '../lessons/03-use-state/examples/01-CounterApp/Counter';
import CounterApp from '../lessons/03-use-state/examples/01-CounterApp/CounterApp';
import UseStateChangeName from '../lessons/03-use-state/examples/02-changeName/UseStateChangeName';
import SkillsUseState from '../lessons/03-use-state/examples/03-addSkills/SkillsUseState';
import LoginLogout from '../lessons/03-use-state/examples/04-LoginLogout/LoginLogout';
import ShowHidePassword from '../lessons/03-use-state/examples/05-ShowHidePassword/ShowHidePassword';
import IfElse from '../lessons/04-conditional-rendering/examples/01-if-else/IfElse';
import TernaryOperatorList from '../lessons/04-conditional-rendering/examples/02-ternary-operator/TernaryOperatorList';
import AdminDashboard from '../lessons/04-conditional-rendering/examples/03-logical-and/AdminDashboard';
import Home from '../pages/Home';
import '../pages/Lesson.css';
import NotFound from '../pages/NotFound';
import AdminDashboardApp from '../projects/admin-dashboard/AdminDashboardApp';
import PlaceholderPage from '../projects/admin-dashboard/components/layout/PlaceholderPage';
import UserManagement from '../projects/admin-dashboard/components/users/UserManagement';
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path='/' element={<Home />} />

        <Route
          path='/props/basic-props'
          element={
            <section className='lesson-page'>
              <header className='lesson-header'>
                <p className='eyebrow'>Lesson 01</p>
                <h1>Basic Props</h1>
                <p className='lesson-lead'>
                  Props let you pass data from a parent component into a child
                  component. Try changing a value below and watch the same
                  component render different content.
                </p>
              </header>

              <div className='demo-grid'>
                <article className='demo-card'>
                  <span className='demo-card-label'>Product</span>
                  <Product
                    name='Laptop'
                    price={50000}
                    category='Electronics'
                    availability='Available'
                  />
                </article>
                <article className='demo-card'>
                  <span className='demo-card-label'>Product</span>
                  <Product
                    name='Mobile'
                    price={20000}
                    category='Electronics'
                    availability='Not Available'
                  />
                </article>
                <article className='demo-card'>
                  <span className='demo-card-label'>Product</span>
                  <Product
                    name='Chair'
                    price={2000}
                    category='Furniture'
                    availability='Available'
                  />
                </article>
                <article className='demo-card'>
                  <span className='demo-card-label'>Employee</span>
                  <Employee
                    name='Piyush'
                    age={30}
                    position='Software Engineer'
                    department='IT'
                    salary={75000}
                  />
                </article>
                <article className='demo-card'>
                  <span className='demo-card-label'>Employee</span>
                  <Employee
                    name='Salman Khan'
                    age={55}
                    position='Actor'
                    department='Entertainment'
                    salary={100000}
                  />
                </article>
              </div>
            </section>
          }
        />

        <Route
          path='/props/typescript-props'
          element={
            <section className='lesson-page'>
              <header className='lesson-header'>
                <p className='eyebrow'>Lesson 02</p>
                <h1>TypeScript Props</h1>
                <p className='lesson-lead'>
                  Describe the shape of your props with a TypeScript interface.
                  Optional fields, such as availability, are marked with a
                  question mark.
                </p>
              </header>

              <div className='demo-grid'>
                <article className='demo-card'>
                  <span className='demo-card-label'>Product</span>
                  <TypeScriptPropsProduct
                    name='Laptop'
                    price={50000}
                    category='Electronics'
                    availability={true}
                  />
                </article>
                <article className='demo-card'>
                  <span className='demo-card-label'>Product</span>
                  <TypeScriptPropsProduct
                    name='Mobile'
                    price={20000}
                    category='Electronics'
                    availability={false}
                  />
                </article>
              </div>
            </section>
          }
        />
        <Route path='/conditional-rendering/if-else' element={<IfElse />} />
        <Route
          path='/conditional-rendering/ternary-operator'
          element={<TernaryOperatorList />}
        />
        <Route
          path='/conditional-rendering/logical-AND-operator'
          element={<AdminDashboard isAdmin={true} />}
        />
        <Route
          path='/props/props-with-destructuring'
          element={<DestructureEmployeeList />}
        />

        <Route path='/state/useState/counter' element={<Counter />} />
        <Route path='/state/useState/counter-app' element={<CounterApp />} />
        <Route
          path='/state/useState/change-name'
          element={<UseStateChangeName />}
        />
        <Route path='/state/useState/skills' element={<SkillsUseState />} />
        <Route path='/state/useState/login' element={<LoginLogout />} />
        <Route
          path='/state/useState/ShowHidePassword'
          element={<ShowHidePassword />}
        />
        <Route path='*' element={<NotFound />} />
      </Route>

      {/* Admin Dashboard App */}
      <Route path='projects/admin-dashboard' element={<AdminDashboardApp />}>
        <Route index element={<PlaceholderPage title='Dashboard Overview' />} />
        <Route path='users' element={<UserManagement />} />
        <Route
          path='analytics'
          element={<PlaceholderPage title='Analytics' />}
        />
        <Route path='settings' element={<PlaceholderPage title='Settings' />} />
        {/* keeps your old link working */}
        <Route
          path='AdminDashboardApp'
          element={<Navigate to='..' replace />}
        />
      </Route>
    </Routes>
  );
}

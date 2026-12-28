import { Outlet } from 'react-router';
import Header from './Header'; // your global header

export default function SiteLayout() {
  return (
    <>
      <a className='skip-link' href='#main-content'>
        Skip to main content
      </a>
      <Header />
      <main id='main-content' className='app-main' tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}

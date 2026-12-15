import Header from './components/layout/Header';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <>
      <a className='skip-link' href='#main-content'>
        Skip to main content
      </a>
      <Header />
      <main id='main-content' className='app-main' tabIndex={-1}>
        <AppRoutes />
      </main>
    </>
  );
}

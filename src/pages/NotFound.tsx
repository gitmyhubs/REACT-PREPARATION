import { Link } from 'react-router';

export default function NotFound() {
  return (
    <section className='not-found'>
      <p className='eyebrow'>Error 404</p>
      <h1>Page not found</h1>
      <p>
        The page you are looking for does not exist or may have been moved. Use the navigation
        above to jump back into the lessons.
      </p>
      <Link to='/' className='btn btn-primary'>
        Go back home
        <svg
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
          aria-hidden='true'
        >
          <path d='M5 12h14M13 6l6 6-6 6' />
        </svg>
      </Link>
    </section>
  );
}

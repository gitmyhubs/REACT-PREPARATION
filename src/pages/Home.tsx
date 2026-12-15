import { Link } from 'react-router';
import './Home.css';

const lessons = [
  {
    to: '/props/basic-props',
    number: '01',
    tag: 'Props · Reusability',
    title: 'Basic Props',
    description:
      'Learn how to pass data into components with props and reuse the same component with different values.',
  },
  {
    to: '/props/typescript-props',
    number: '02',
    tag: 'TypeScript · Interfaces',
    title: 'TypeScript Props',
    description:
      'Make your components safer by typing props with interfaces, optional fields and clear data shapes.',
  },
];

export default function Home() {
  return (
    <div className='home'>
      <section className='hero' aria-labelledby='hero-title'>
        <div className='hero-content'>
          <p className='eyebrow'>
            <span className='eyebrow-dot' aria-hidden='true' />
            React Interview Preparation
          </p>
          <h1 id='hero-title'>
            Learn React by building, <span>not memorizing.</span>
          </h1>
          <p className='hero-description'>
            A simple, hands-on path to the React concepts you will be asked about in interviews.
            Start with the basics and build up one lesson at a time.
          </p>
          <div className='hero-actions'>
            <Link to='/props/basic-props' className='btn btn-primary'>
              Start with Basic Props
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
            <Link to='/props/typescript-props' className='btn btn-secondary'>
              TypeScript Props
            </Link>
          </div>
          <p className='hero-note'>
            <svg
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
              aria-hidden='true'
            >
              <path d='m5 12.5 4.2 4.2L19 7' />
            </svg>
            2 focused lessons. Learn at your own pace.
          </p>
        </div>

        <div className='hero-visual' aria-hidden='true'>
          <div className='code-card'>
            <div className='code-card-bar'>
              <span className='code-dot code-dot-red' />
              <span className='code-dot code-dot-yellow' />
              <span className='code-dot code-dot-green' />
              <span className='code-file'>Product.tsx</span>
            </div>
            <pre className='code-block'>
              <code>
                <span className='code-line'>
                  <span className='token-keyword'>interface</span>{' '}
                  <span className='token-type'>ProductProps</span> {'{'}
                </span>
                <span className='code-line'>
                  {'  '}
                  <span className='token-property'>name</span>{': '}
                  <span className='token-type'>string</span>;
                </span>
                <span className='code-line'>
                  {'  '}
                  <span className='token-property'>price</span>{': '}
                  <span className='token-type'>number</span>;
                </span>
                <span className='code-line'>
                  {'  '}
                  <span className='token-property'>category</span>{': '}
                  <span className='token-type'>string</span>;
                </span>
                <span className='code-line'>
                  {'  '}
                  <span className='token-property'>availability</span>
                  {'?: '}
                  <span className='token-type'>boolean</span>;
                </span>
                <span className='code-line'>{'}'}</span>
                <span className='code-line'>{' '}</span>
                <span className='code-line'>
                  <span className='token-keyword'>function</span>{' '}
                  <span className='token-function'>Product</span>
                  {'({ '}
                  <span className='token-property'>name</span>,{' '}
                  <span className='token-property'>price</span>
                  {' }: '}
                  <span className='token-type'>ProductProps</span>) {'{'}
                </span>
                <span className='code-line'>
                  {'  '}
                  <span className='token-keyword'>return</span>{' '}
                  <span className='token-tag'>&lt;h3&gt;</span>
                  {'{name} · ₹{price}'}
                  <span className='token-tag'>&lt;/h3&gt;</span>;
                </span>
                <span className='code-line'>{'}'}</span>
              </code>
            </pre>
          </div>

          <div className='floating-chip'>
            <span className='floating-chip-icon'>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2.4'
                strokeLinecap='round'
                strokeLinejoin='round'
              >
                <path d='m5 12.5 4.2 4.2L19 7' />
              </svg>
            </span>
            <span>
              <strong>Reusable by design</strong>
              <small>One component, many props</small>
            </span>
          </div>
        </div>
      </section>

      <section className='lessons' aria-labelledby='lessons-title'>
        <div className='section-heading'>
          <div className='section-heading-copy'>
            <p className='eyebrow'>Course roadmap</p>
            <h2 id='lessons-title'>Start with the fundamentals</h2>
          </div>
          <span className='lesson-count'>2 lessons</span>
        </div>

        <div className='lesson-grid'>
          {lessons.map((lesson) => (
            <Link key={lesson.to} to={lesson.to} className='lesson-card'>
              <div className='lesson-card-top'>
                <span className='lesson-index'>{lesson.number}</span>
                <span className='lesson-tag'>{lesson.tag}</span>
              </div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              <span className='lesson-card-footer'>
                Explore lesson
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
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import type {
  FocusEvent as ReactFocusEvent,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { allLessons, lessonCategories } from '../../data/lessons';
import './Header.css';

const DESKTOP_MEDIA_QUERY = '(min-width: 861px)';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLessonsOpen, setIsLessonsOpen] = useState(false);
  const { pathname } = useLocation();
  const isLessonsActive = allLessons.some((lesson) => pathname.startsWith(lesson.to));

  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const dropdownButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const focusFirstLessonRef = useRef(false);

  const isDesktop = () => window.matchMedia(DESKTOP_MEDIA_QUERY).matches;

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const closeMenus = () => {
    clearCloseTimer();
    setIsMenuOpen(false);
    setIsLessonsOpen(false);
  };

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
        setIsLessonsOpen(false);

        if (closeTimerRef.current !== null) {
          window.clearTimeout(closeTimerRef.current);
          closeTimerRef.current = null;
        }
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);

      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    desktopQuery.addEventListener('change', handleDesktopChange);

    return () => desktopQuery.removeEventListener('change', handleDesktopChange);
  }, []);

  useEffect(() => {
    if (!isLessonsOpen || !focusFirstLessonRef.current) return;

    focusFirstLessonRef.current = false;
    dropdownRef.current?.querySelector<HTMLAnchorElement>('.dropdown-item')?.focus();
  }, [isLessonsOpen]);

  const handleDropdownPointerEnter = (event: ReactPointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== 'mouse' || !isDesktop()) return;

    clearCloseTimer();
    setIsLessonsOpen(true);
  };

  const handleDropdownPointerLeave = (event: ReactPointerEvent<HTMLLIElement>) => {
    if (event.pointerType !== 'mouse' || !isDesktop()) return;

    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsLessonsOpen(false);
      closeTimerRef.current = null;
    }, 150);
  };

  const handleDropdownBlur = (event: ReactFocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      clearCloseTimer();
      setIsLessonsOpen(false);
    }
  };

  const handleDropdownToggle = (event: ReactMouseEvent<HTMLButtonElement>) => {
    clearCloseTimer();

    if (isDesktop() && event.detail > 0 && isLessonsOpen) return;

    setIsLessonsOpen((open) => !open);
  };

  const handleDropdownButtonKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowDown') return;

    event.preventDefault();
    clearCloseTimer();

    if (isLessonsOpen) {
      dropdownRef.current?.querySelector<HTMLAnchorElement>('.dropdown-item')?.focus();
      return;
    }

    focusFirstLessonRef.current = true;
    setIsLessonsOpen(true);
  };

  const handleHeaderKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key !== 'Escape') return;

    if (isLessonsOpen) {
      clearCloseTimer();
      setIsLessonsOpen(false);
      dropdownButtonRef.current?.focus();
      return;
    }

    if (isMenuOpen) {
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    }
  };

  const toggleMenu = () => {
    const nextMenuOpen = !isMenuOpen;

    clearCloseTimer();
    setIsMenuOpen(nextMenuOpen);
    setIsLessonsOpen(nextMenuOpen && isLessonsActive);
  };

  return (
    <>
      <header ref={headerRef} className='site-header' onKeyDown={handleHeaderKeyDown}>
        <div className='header-inner'>
          <Link to='/' className='brand' aria-label='ReactPrep home' onClick={closeMenus}>
            <span className='brand-mark' aria-hidden='true'>
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.6'>
                <circle cx='12' cy='12' r='1.9' fill='currentColor' stroke='none' />
                <ellipse cx='12' cy='12' rx='9.5' ry='3.9' />
                <ellipse cx='12' cy='12' rx='9.5' ry='3.9' transform='rotate(60 12 12)' />
                <ellipse cx='12' cy='12' rx='9.5' ry='3.9' transform='rotate(120 12 12)' />
              </svg>
            </span>
            <span className='brand-text'>
              <span className='brand-name'>
                React<span>Prep</span>
              </span>
              <span className='brand-tagline'>Interview Preparation</span>
            </span>
          </Link>

          <button
            ref={menuButtonRef}
            type='button'
            className={`menu-toggle${isMenuOpen ? ' is-open' : ''}`}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls='primary-navigation'
            onClick={toggleMenu}
          >
            {isMenuOpen ? (
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                aria-hidden='true'
              >
                <path d='M6 6l12 12M18 6 6 18' />
              </svg>
            ) : (
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                aria-hidden='true'
              >
                <path d='M4 7h16M4 12h16M4 17h16' />
              </svg>
            )}
          </button>

          <nav
            id='primary-navigation'
            className={`nav${isMenuOpen ? ' is-open' : ''}`}
            aria-label='Primary navigation'
          >
            <ul className='nav-list'>
              <li className='nav-item'>
                <NavLink
                  to='/'
                  end
                  className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
                  onClick={closeMenus}
                >
                  Home
                </NavLink>
              </li>

              <li
                ref={dropdownRef}
                className='nav-item nav-dropdown'
                onPointerEnter={handleDropdownPointerEnter}
                onPointerLeave={handleDropdownPointerLeave}
                onBlur={handleDropdownBlur}
              >
                <button
                  ref={dropdownButtonRef}
                  type='button'
                  className={`nav-link dropdown-toggle${
                    isLessonsActive || isLessonsOpen ? ' is-active' : ''
                  }`}
                  aria-expanded={isLessonsOpen}
                  aria-controls='lessons-menu'
                  onClick={handleDropdownToggle}
                  onKeyDown={handleDropdownButtonKeyDown}
                >
                  Lessons
                  <svg
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    aria-hidden='true'
                  >
                    <path d='m6 9 6 6 6-6' />
                  </svg>
                </button>

                <div id='lessons-menu' className={`dropdown-menu${isLessonsOpen ? ' is-open' : ''}`}>
                  <div className='dropdown-groups'>
                    {lessonCategories.map((category) => (
                      <section
                        key={category.id}
                        className='dropdown-group'
                        aria-label={category.label}
                      >
                        <p className='dropdown-group-title'>{category.label}</p>
                        <ul className='dropdown-list'>
                          {category.lessons.map((lesson) => (
                            <li key={lesson.to}>
                              <NavLink
                                to={lesson.to}
                                className={({ isActive }) =>
                                  `dropdown-item${isActive ? ' is-active' : ''}`
                                }
                                title={lesson.description}
                                onClick={closeMenus}
                              >
                                <span className='dropdown-number'>{lesson.number}</span>
                                <span className='dropdown-text'>
                                  <span className='dropdown-title'>{lesson.title}</span>
                                  <span className='dropdown-desc'>{lesson.description}</span>
                                </span>
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </div>
              </li>
            </ul>

            <Link to='/props/basic-props' className='nav-cta' onClick={closeMenus}>
              Start Learning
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
          </nav>
        </div>
      </header>

      {isMenuOpen && <div className='nav-backdrop' aria-hidden='true' onClick={closeMenus} />}
    </>
  );
}

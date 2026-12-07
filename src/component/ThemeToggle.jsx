import { useContext } from 'react'
import { ThemeContext } from '../App'
import './ThemeToggle.css'

const ThemeToggle = () => {

  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div className="ThemeToggle">

      <button
        type="button"
        className="theme-button"
        onClick={toggleTheme}
        aria-label={
          theme === 'dark'
            ? '라이트 모드로 변경'
            : '다크 모드로 변경'
        }
      >

        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >

          {theme === 'dark' ? (
            <>
              <circle cx="12" cy="12" r="4" />

              <path d="M12 2v2" />
              <path d="M12 20v2" />

              <path d="M2 12h2" />
              <path d="M20 12h2" />

              <path d="m4.93 4.93 1.42 1.42" />
              <path d="m17.65 17.65 1.42 1.42" />
              <path d="m6.35 17.65-1.42 1.42" />
              <path d="m19.07 4.93-1.42 1.42" />
            </>
          ) : (
            <path
              d="M20.9 13.35A9 9 0 0 1
                 10.65 3.1a9 9 0 1 0
                 10.25 10.25Z"
            />
          )}

        </svg>

      </button>

    </div>
  )
}

export default ThemeToggle
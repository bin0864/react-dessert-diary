import { useContext } from 'react'
import { ThemeContext } from '../App'

import './ThemeToggle.css'

export default function ThemeToggle() {

  const { theme, toggleTheme } = useContext(ThemeContext)

  const dark = theme === 'dark'

  const label = dark
    ? '라이트 모드로 변경'
    : '다크 모드로 변경'

  return (
    <button
      type="button"
      className="theme-button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >

      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >

        {dark ? (

          <>
            <circle cx="12" cy="12" r="4" />

            <path d="M12 2v2m0 16v2M2 12h2m16 0h2" />

            <path d="M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42" />

            <path d="M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
          </>

        ) : (

          <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />

        )}

      </svg>

    </button>
  )
}
import ThemeToggle from './ThemeToggle'

export default function Receipt({
  className = '',
  children
}) {

  return (
    <main className={`receipt ${className}`.trim()}>

      <div className="receipt-topbar">
        <ThemeToggle />
      </div>

      {children}

    </main>
  )
}
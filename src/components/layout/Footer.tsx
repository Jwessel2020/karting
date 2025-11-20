export function Footer() {
  return (
    <footer className="site-footer" id="connect">
      <div className="page-width">
        <p>© {new Date().getFullYear()} IE Karting Club · Student operated.</p>
        <p>
          Operated by IE students at Kartpetania · Tillotson T4 by MJ Racing · Rotax Max with Ángel
          Burgueño.
        </p>
        <p>
          Questions? Email{' '}
          <a href="mailto:iekarting@ie.edu" style={{ color: 'var(--color-cyan-300)' }}>
            iekarting@ie.edu
          </a>
          .
        </p>
      </div>
    </footer>
  )
}


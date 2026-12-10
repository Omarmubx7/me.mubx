/** Name, the word that runs through the story, and three ways in. */
export default function Nav() {
  return (
    <header className="nav">
      <a href="/#top" className="nav-name">
        Omar Mubaidin<span className="nav-word" aria-hidden="true">participant</span>
      </a>
      <nav aria-label="Main">
        <a href="/#projects">Work</a>
        <a href="/#tech-stack">Shelf</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  )
}

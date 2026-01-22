export default function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Proyectos</h2>

      <div className="grid">
        <div className="card">
          <h3>Cafetería Local</h3>
          <p>Landing page con menú y formulario.</p>
          <span>HTML · CSS · React</span>
        </div>

        <div className="card">
          <h3>Web para Coach</h3>
          <p>Página de servicios con CTA.</p>
          <span>React · JavaScript</span>
        </div>

        <div className="card">
          <h3>App de gastos</h3>
          <p>App móvil para control de gastos.</p>
          <span>Flutter</span>
        </div>
      </div>
    </section>
  )
}

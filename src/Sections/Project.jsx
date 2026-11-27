import "../style/Project.css"

function Project() {
  const projects = [
    {
      number: "01",
      title: "Portfolio Website",
      description: "A responsive personal portfolio built with React and Vite.",
      tags: ["React", "CSS"],
      link: "https://github.com/Rohit-Rana-01/Portfolio"
    },
    {
       number: "02",
      title: "Customer Churn Prediction Using Machine Learning",
      description: "A simple machine learning project that predicts whether a customer is likely to churn or stay based on basic customer information.",
      tags: ["Python","Pandas ","Scikit-learn"],
      link: "https://github.com/Rohit-Rana-01/churn-prediction-using-data-science"
    }
  ] 

  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <span>Projects</span>
        <h2>Selected work</h2>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <span>{project.number}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <a href={project.link} target="_blank" rel="noreferrer">View source</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Project
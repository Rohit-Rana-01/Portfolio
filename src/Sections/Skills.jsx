import "../style/Skills.css"

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "Git"]

  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <span>SKILLS</span>
        <h2>Technologies I'm learning and using.</h2>
      </div>
      <div className="skill-grid">
        {skills.map((skill,index) => (
          <div className="skill-card" key={index}>{skill}</div>
        ))}
      </div>
    </section>
  )
}

export default Skills
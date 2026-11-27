import "../style/Home.css"
import images from"../assets/images.png"
function Home(){
    return(
    <>
      <section className="home" id="home">
        <div className="hero">
          <p className="eyebrow">Hello, I'm</p>
          <h1>Rohit Rana</h1>
          <h2>Computer Science Student & Developer</h2>
          <p className="doing">
            B.Tech 3rd Year student Learning, building, and strengthening my foundations
            in software development while preparing for internships.
          </p>
          <div className="hero-actions">
            <a className="herobtn primary" href="#projects">View Projects</a>
            <a className="herobtn" href="#contact">Get in touch</a>
            <a className="herobtn"href="./Rohit Rana resume.pdf" download="Rohit_resume.pdf">Get Resume</a>
          </div>
          <div className="social-links" aria-label="Social profiles">
            <a
              className="social-link"
              href="https://github.com/Rohit-Rana-01"
              target="_blank"
            >
              💠GitHub
            </a>
            <a
              className="social-link"
              href="https://www.linkedin.com/in/rohit-rana-b746b9353"
              target="_blank"
            >
              💠LinkedIn
            </a>
            <a
              className="social-link"
              href="https://leetcode.com/u/Rohit_Rana_999/"
              target="_blank"
            >
              💠LeetCode
            </a>
          </div>
        </div>
        <div className="heroimage" >
          <img src={images}alt="Rohit Rana" />
        </div>
      </section>

    </>
    );
}
export default Home;
import "../style/Contact.css"

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <span>Have a project or internship opportunity?</span>
      <h2>Let's connect.</h2>
      <div className="contact-socials">
        <a
          className="contact-link"
          href="https://github.com/Rohit-Rana-01"
          target="_blank"
        >
          💠Visit my GitHub
        </a>
        <a
          className="contact-link"
          href="https://www.linkedin.com/in/rohit-rana-b746b9353"
          target="_blank"
        >
          💠Visit my LinkedIn
        </a>
        <a
          className="contact-link"
          href="https://leetcode.com/u/Rohit_Rana_999/"
          target="_blank"
        >
          💠Visit my LeetCode
        </a>
      </div>
    </section>
  )
}

export default Contact
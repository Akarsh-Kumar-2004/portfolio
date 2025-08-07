// src/pages/Contact.jsx
import '../styles/Contact.css'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

export default function Contact() {
  return (
    <div className="contact-page section">
      <div className="floating-box contact-box">
        <div className="social-icons">
          <a href="https://github.com/Akarsh-Kumar-2004" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/eta-akarsh-kumar/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
          <a href="https://x.com/akarsh_404?t=1-5xC1YUE7EEf25B0XZppA&s=09 " target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>
      </div>
    </div>
  )
}

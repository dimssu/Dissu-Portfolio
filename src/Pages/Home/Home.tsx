import Hero from '../../Components/Hero/Hero'
import Experience from '../../Components/Experience/Experience'
import Projects from '../../Components/Projects/Projects'
import GitCalendar from '../../Components/GitCalendar/GitCalendar'
import ContactMe from '../../Components/ContactMe/ContactMe'
import OpenSource from '../../Components/OpenSource/OpenSource'
import ResumeBackground from '../../Components/ResumeBackground/ResumeBackground'

const Home = () => {
  return (
    <>
      <section id="home-section">
        <Hero />
      </section>
      <section id="experience-section">
        <Experience />
      </section>
      <section id="opensource-section">
        <OpenSource />
      </section>
      <section id="projects-section">
        <Projects />
      </section>
      <section id="github-section">
        <GitCalendar />
      </section>
      <section id="background-section">
        <ResumeBackground />
      </section>
      <section id="contact-section">
        <ContactMe />
      </section>
    </>
  )
}

export default Home

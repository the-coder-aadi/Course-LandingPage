import CourseCard from "./Components/coursecard"
import Header from "./Components/Header"
import StickyNavbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import CourseCurriculumAndProjects from "./Components/whatyoulearn"
import WhyChooseSection from "./Components/whychoose"
import InstructorSection from "./Components/instructorsection"
import AdmissionProcess from "./Components/Admissionpro"
import FeeStructure from "./Components/FeeStructure"
import NbfcPartners from "./Components/NBFCPartners"
import WhoIsThisCourseFor from "./Components/CourseFor"
import CourseComparison from "./Components/CourseComparison"
import AboutIitPatna from "./Components/aboutiitpatna"
import MasaiHelpSection from "./Components/masaihelp"
import FaqSection from "./Components/FAQ"
import ContactUs from "./Components/Contact"
import MobileStickyCTA from "./Components/mobilestickycta"


function App() {
  return(
      <>
      <StickyNavbar />
      <Header />
      <Hero />
     <CourseCard />
     <WhyChooseSection />
     <CourseCurriculumAndProjects />
     <InstructorSection />
     <AdmissionProcess />
     <FeeStructure />
     <NbfcPartners />
     <WhoIsThisCourseFor />
     <CourseComparison />
     <AboutIitPatna />
     <MasaiHelpSection />
     <FaqSection />
     <ContactUs />
     <MobileStickyCTA />
    </>
  )
}
export default App
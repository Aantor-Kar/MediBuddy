import Navbar from "./components/Navbar.jsx"
import Card from "./components/Card.jsx"
import "./index.css"
import styles from "./components/ScopedHome.module.css"
function Home() {
  return (
    <div className={styles.root}>
      {/* ...existing code... */}
      <div className="header">
        <div className="brand">
          <img src="health.svg" alt="" className="badge" />
          <h1 className="text-[24px] brand x1">MediBuddy</h1>
        </div>
        <h1 className="text-[28px] x1">Digital Psychological Intervention System</h1>
        <button className="log">Log in</button>
      </div>
      <Navbar/>
      <div className="main">
        <img src="/ui_revamp_searchBanner1.svg" alt="" className="img1" />
        <div>
          <h1 className="text-[30px] x1">Psychological Support for College Students</h1>
          <h3 className="text-md x3">Access confidential mental health resources and connect with peers through our platform.</h3>
          <a href="/#/chatbot" className="start">Get Started</a>
        </div>
        <img src="/ui_revamp_searchBanner2.svg" alt="" className="img1" />
      </div>
      <div className="cards">
        <Card bg="#E5F9F8" link="/#/chatbot" image="/health.svg" title="AI Guided First Aid Support" content="Chat with our AI for coping strategies and professional referrals" />
        <Card bg="#E9FAEE" image="/logo1.svg" title="Confidential Booking System" content="Schedule an appointment with an on-campus counsellor or mental health helpline" />
        <Card bg="#F1EDFD" link="/#/vid" image="/video.svg" title="Psycho-educational Resource Hub" content="Explore videos, relaxation audios, and mental wellness guides" />
        <Card bg="#FFF3D6" image="/peer.svg" title="Peer Support Platform" content="Join a moderated forum to connect with fellow students for support" />
      </div>
      <div className="picture">
        <div className="connect">
          <div className="bod">
            <h2 className="text-[28px] font-bold">Connect with your on-campus psychiatrist</h2>
            <p className="text-[17px]">Your mental health is just as important as your physical health, and our campus psychiatrist is here to support you every step of the way. Whether you’re navigating academic stress, adjusting to college life, or managing ongoing mental health concerns, professional guidance can make a real difference.</p>
            <div className="slideButton">
              <div className="but1 text-[18px] font-bold">Find Counselor Near You</div>
              <div className="but2 text-[18px] font-bold">&gt;</div>
            </div>
          </div>
        </div>
        <div className="illustration">
          <img src="/doctor-consult.svg" alt="" className="img2" />
          <div className="text">
            <h2 className="text-[beige] font-semi-bold text-[26px] mb-2">
              Looking for an Expert
            </h2>
            <p className="text-white text-[17px] font-[400]">
              Our website is home to some of the eminent doctors in the world.
            </p>
            <a className="dataLayer" href="https://www.maxhealthcare.in/find-a-doctor">
              Find a Doctor
            </a>
          </div>
        </div>
      </div>
      </div>
  )
}

export default Home

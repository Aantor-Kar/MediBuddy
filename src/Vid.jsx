import Navbar from "./components/Navbar.jsx";
import Video from "./components/Video.jsx";
import "./index2.css";
import { useEffect } from "react";
function Vid() {
  useEffect(() => {
    // Update favicon
    const faviconUrl = "/video.svg";
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement("link");
      if (link instanceof HTMLLinkElement) {
        link.rel = "icon";
        document.head.appendChild(link);
        link.type = "image/svg+xml";
        link.href = faviconUrl;
      }
    } else if (link instanceof HTMLLinkElement) {
      link.type = "image/svg+xml";
      link.href = faviconUrl;
    }
    document.title = "Psycho-educational Hub";
    return () => {
    };
  }, []);
  return (
    <>
      <div className="header2">
        <div className="brand1">
          <img src="video.svg" alt="" className="badge2" />
          <h1 className="text-[24px] brand2">Psycho-educational Hub: Explore Videos and Resources</h1>
        </div>
      </div>
      <Navbar />
      <div className="main1">
        <img src="/psycho1.jpg" alt="" className="img1" />
        <div>
          <h1 className="text-[30px] x2">Learn about the intricacies of your Mind</h1>
          <h3 className="text-[20px] x4">Access confidential mental health resources and videos to relax and make your stress disappear.</h3>
        </div>
        <img src="/psycho5.png" alt="" className="img1" />
      </div>
      <div className="video-container">
        <Video video1="/Anger Management _ 5 Minute Video.mp4" caption1="Anger Management _ 5 Minute Video" video2="/THE SCIENCE OF ANGER.mp4" caption2="THE SCIENCE OF ANGER" video3="/Why Do We Lose Control of Our Emotions .mp4" caption3="Why Do We Lose Control of Our Emotions" video4="/Brené Brown on Blame.mp4" caption4="Brené Brown on Blame" category="Anger Management" />
        <Video video1="/Anxiety_ Why Humans Experience Anxiety.mp4" caption1="Anxiety_ Why Humans Experience Anxiety" video2="/FEAR VS ANXIETY.mp4" caption2="FEAR VS ANXIETY" video3="/You ll Never See Social Anxiety The Same After Watching This _🔥.mp4" caption3="You ll Never See Social Anxiety The Same After Watching This _🔥" video4="/Fight Flight Freeze – Anxiety Explained For Teens.mp4" caption4="Fight Flight Freeze – Anxiety Explained For Teens" category="Dealing With Anxiety" />
        <Video video1="/Brené Brown on Empathy.mp4" caption1="Brené Brown on Empathy" video2="/The Importance of Empathy.mp4" caption2="The Importance of Empathy" video3="/Why Mindfulness Is a Superpower_ An Animation.mp4" caption3="Why Mindfulness Is a Superpower_ An Animation" video4="/How to help someone who is suicidal.mp4" caption4="How to help someone who is suicidal" category="Empathy and Support" />
      </div>
    </>
  );
}

export default Vid;

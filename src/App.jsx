import logo from "./assets/IMG_0727.JPG";
import photo from "./assets/image.png";
import { useState } from "react";

function App() {
    const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };
  return (
    <div className={darkMode ? "App dark" : "App light"}>

      <header className="header">
        <img src={logo} className="logo" />
        <h1>Goal Oriented Academy</h1>

        <button className="mode-btn" onClick={toggleMode}>
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </header>

      <nav className="navbar">
        <ul>
          <li> <a href="https://www.behance.net/galleries/graphic-design">Graphic Design</a></li>
          <li><a href="https://www.freecodecamp.org/news/what-is-game-development/">Game Development</a></li>
          <li><a href="https://robotechvision.com">Robotech</a></li>
          <li><a  href="https://youtu.be/QRRP4_jZOMk?si=zGEuh-W_WPm3HenH">Hackathons</a></li>
        </ul>
      </nav>


      <section className="card">
        <div className="content">
          <div className="text-area">
            <h1 className="text">GOA Programming Academy</h1>
            <p>
              Learn Programming With Us.<br />
              Build your dreams
            </p>
          <button>  <a href='https://www.facebook.com/share/1aH4uydApY/?mibextid=wwXIfr'>Message us!</a></button>
    
          </div>
          <img src={photo}  className="photo" />
        </div>
      </section>

      <main className="BD">
        <h2 className="h2body">Our Programming Courses</h2>
      <div className="coursecontainer">
        <div className="course">
          <h3>Oncea week</h3>
          <p>HTML, CSS, JavaScript</p>
        </div>
        <div className="course">
          <h3>Twice a week</h3>
          <p>HTML, CSS, JavaScript,Python</p>
        </div>
        <div className="course">
          <h3>Three times a week</h3>
          <p>HTML, CSS, JavaScript,Java,Python</p>
        </div>
        </div>
        <div className="aboutgoa">
        <h2>
          What makes GOA different?
        </h2><br></br>
        <div className="goacontent">
        <p>
        <b> Online Learning:</b> Our studying method is fully digital allowing students to learn from the comfort of home while receiving  instruction from top-tier mentors.
        <br></br><br></br>
        <b>Expert Mentorship & Leadership:</b> No student is left behind Alongside professional mentors, our dedicated Leaders are there to guide students through every challenge , whether it is a tough line of code or a need for motivation.
        <br></br> <br></br>
      <b>Diverse Parts:</b> Whether your interest lies in mastering a specific programming language such as (Python, JavaScript, Java, etc.), exploring the creative world of Graphic Design, or building the future with Robotech. we have a specialized path for you.
<br></br><br></br>
      <b>Competitive Hackathons:</b> We believe in learning by doing. Our regular hackathons challenge students to apply their skills in real-world scenarios, fostering teamwork and high-pressure problem-solving
        </p>
    </div>
  </div>
</main>
<footer className="footer">
  <div >

    <div className="footsecttion">
      <h4>Contact us:</h4>
      <p>Phone +995 555 972 634</p>
    </div>
    <div className="footsecttion">
    <div className="soclinks">
      <a href='https://www.facebook.com/share/1aH4uydApY/?mibextid=wwXIfr'>Facebook  |</a>
      <a href='https://youtube.com/@goal_oriented_academy__goa?si=xq00F45hQE-n18TK'>YouTube</a>
    </div>
    </div>
  </div>
  <div className="bottom">
    <p>&copy; 2026 Goal Oriented Academy | All rights reserved.</p>
  </div>
</footer>
</div>
  );
}

export default App;

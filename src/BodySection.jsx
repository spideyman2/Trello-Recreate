import { useState } from "react";
import trello from "./assets/trelloimage.png";
import emailMagic from "./assets/email-magic.png";

function BodySection() {
  const [margin, setMargin] = useState(40);
  return (
    <div>
      <div className="learn-more-div">
        <strong>
          <p>
            Accelerate your teams' work with AI features now available for all
            Premium and Enterprise!
          </p>
          <a href="" id="learn-more-text">
            Learn more.
          </a>
        </strong>
      </div>
      <div className="body-section">
        <div className="text-div" style={{ "--margin-left": `${margin}px` }}>
          <h2>Capture, organize, and tackle your to-dos from anywhere.</h2>
          <p className="body-text">
            Escape the clutter and chaos—unleash your productivity with Trello.
          </p>

          <p className="body-text">
            By entering my email, I acknowledge the Atlassian Privacy Policy
          </p>
          <br />
          <FormDiv />
          <p className="body-text">Watch Video</p>
        </div>
        <div className="image-div">
          <img src={trello} alt="" />
        </div>
      </div>
      {/* <div className="body-div-two">
          <strong>
            <TrelloTypeSection />
          </strong>
        </div> */}
      <div className="features-div">
        <strong>
          <p className="msg">From message to action</p>
        </strong>
        <center>
          <p className="msg1">
            Quickly turn communication from your favorite apps into to-dos,
            keeping all{" "}
          </p>
          <p id="execption">
            your discussions and tasks organized in one place.
          </p>
        </center>
        <div className="email-magic-div">
          <img src={emailMagic} alt="" />
          <div className="email-magic-text-div">
            <p className="email-logic-text">EMAIL LOGIC</p>
            <center>
              {" "}
              <p id="para-email-magic">
                Easily turn your emails into to-dos! Just forward them to your
                Trello Inbox, and they’ll be transformed by AI into organized
                to-dos with all the links you need.
              </p>
            </center>
          </div>
        </div>
        <div className="email-magic-div" id="email-div">
          <img src={emailMagic} alt="" />
          <div className="email-magic-text-div">
            <p className="email-logic-text">EMAIL LOGIC</p>
            <center>
              {" "}
              <p id="para-email-magic">
                Easily turn your emails into to-dos! Just forward them to your
                Trello Inbox, and they’ll be transformed by AI into organized
                to-dos with all the links you need.
              </p>
            </center>
          </div>
        </div>
        <TrelloTypeSection />
        <div className="features-div-holder">
          <DivUsingProps
            title="Integrations"
            description="Connect the apps you are already using into your Trello workflow."
            buttonText="Browser Integrations"
          />
          <DivUsingProps
            title="Automation"
            description="No-code automation is built into every Trello board. Focus on the work that matters most and let the robots do the rest."
            buttonText="Get to know Automation"
          />
          <DivUsingProps
            title="Card mirroring"
            description="View all your to-dos from multiple boards in one place. Mirror a card to keep track of work wherever you need it!"
            buttonText="Compare plans"
          />
        </div>
        <div className="contact-us">
          <h2>Get started with Trello today</h2>
          <FormDiv />
          <p>
            By entering my email, I acknowledge the Atlassian Privacy Policy
          </p>
        </div>
        <div className="nav-grid">
          <div className="nav-card active">
            <h3 className="nav-title">About Trello</h3>
            <p className="nav-text">What’ s behind the boards.</p>
          </div>
          <div className="nav-card">
            <h3 className="nav-title">Jobs</h3>
            <p className="nav-text">
              Learn about open roles on the Trello team.
            </p>
          </div>
          <div className="nav-card">
            <h3 className="nav-title">Apps</h3>
            <p className="nav-text">
              Download the Trello App for your Desktop or Mobile devices.
            </p>
          </div>
          <div className="nav-card">
            <h3 className="nav-title">Contact us</h3>
            <p className="nav-text">
              Need anything? Get in touch and we can help.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormDiv() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted with email:", email);
  };

  return (
    <div>
      <div className="div">
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button id="sign-up" type="submit">
            <p>Sign up - it's free!</p>
          </button>
        </form>
      </div>
    </div>
  );
}

function TrelloTypeSection() {
  return (
    <div>
      <p className="body-text">TRELLO 101</p>
      <p className="body-text trello101">
        Stay organized and efficient with Inbox, Boards, and Planner. Every
        to-do, idea, or responsibility—no matter how small—finds its place,
        keeping you at the top of your game.
      </p>
    </div>
  );
}

function DivUsingProps({ title, description, buttonText }) {
  return (
    <div className="feature">
      <h3>{title}</h3>
      <p className="feature-id">{description}</p>
      <div className="button-container" style={{ textAlign: "center" }}>
        <button className="browser-btn">{buttonText}</button>
      </div>
    </div>
  );
}

export default BodySection;

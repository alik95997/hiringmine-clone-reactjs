import { useState, useEffect } from "react";
// Image
import hiringMineLogo from "./assets/Hiring Mine Logo-453a72d3.png";
import hero from "./assets/hero.png";
import frame1 from "./assets/frame1.png";
import frame2 from "./assets/frame2.png";
import banner from "./assets/banner_career-4b7d86fb.webp";
import mOnly from "./assets/monly.png";
import footerLogo from "./assets/footer-logo.png";
// Images end

import "./App.css";

function Header() {
  const [isMenuVisible, setMenuVisible] = useState(false);
  const toggleMenu = () => {
    setMenuVisible(!isMenuVisible);
  };

  return (
    <section className="navbar">
      <div className="logo-div">
        <a href="/">
          <img src={hiringMineLogo} alt="Hiring Mine Logo" />
        </a>
      </div>

      <div className={`nav-menu ${isMenuVisible ? "show" : ""}`}>
        <ul>
          <li>
            <a href="/">About Us</a>
          </li>
          <li>
            <a href="/">People</a>
          </li>
          <li>
            <a href="/">Resume Checker</a>
          </li>
          <li>
            <a href="/">Jobs</a>
          </li>
          <li>
            <a href="/">Login</a>
          </li>
          <li>
            <a href="/">Join Now</a>
          </li>
          <li>
            <a href="/">Employee / Post Job</a>
          </li>
        </ul>
      </div>

      <div className="toggle">
        <i className="fas fa-bars" onClick={toggleMenu} id="toggle-btn"></i>
      </div>
    </section>
  );
}
function Hero() {
  return (
    <>
      <section className="hero-section">
        <div className="content">
          <h1 className="heading">Dig. Apply Prepare Your Future</h1>
          <p>
            Hiring Mine connects employer and job seekers, where employers are
            the source of the resources and the job seeker can find and apply
            for their targeted job.
          </p>
        </div>
        <div className="input-search">
          <input type="text" placeholder="Search by Role or Keyword" />
        </div>

        <div className="find-jobs-btn">
          <button>Find Jobs</button>
        </div>
        <h1 className="Popular-searches">Popular Searches</h1>
        <div className="popular-searches-btn">
          <button>Software</button>
          <button>Developer</button>
          <button>Backend</button>
          <button>Reac t</button>
          <button>Node</button>
          <button>React Native</button>
          <button>Flutter</button>
          <button>UI/Ux</button>
          <button>Designer</button>
          <button>Web</button>
          <button>SEO</button>
          <button>Marketing</button>
          <button>Writer</button>
        </div>
      </section>
    </>
  );
}

function HeroImage() {
  return (
    <>
      <div className="hero-image">
        <img src={hero} alt="" />
      </div>
    </>
  );
}

function Heading1() {
  return (
    <div className="lat-Job-hdng">
      <h3 className="h1 h-sm-2 h-md-3 h-lg-4">
        <span className="">Latest And Top </span> <span>Job Opening</span>
      </h3>
    </div>
  );
}

const Slider = () => {
  const [jobChunks, setJobChunks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchApiForCarousel = async () => {
      try {
        const response = await fetch(
          "https://backend-prod.app.hiringmine.com/api/jobAds/all?limit=10&pageNo=1&keyWord=&category=&isPending=false"
        );
        const data = await response.json();

        const jobs = data.data || [];
        const chunks = [];
        let currentChunk = [];

        jobs.forEach((job, index) => {
          currentChunk.push(job);
          if (currentChunk.length === 3 || index === jobs.length - 1) {
            chunks.push(currentChunk);
            currentChunk = [];
          }
        });

        setJobChunks(chunks);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Error fetching job postings.");
      }
    };

    fetchApiForCarousel();
  }, []);

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div id="jobCarousel" className="carousel slide" data-bs-ride="carousel">
      <div className="carousel-inner">
        {jobChunks.map((chunk, idx) => (
          <div
            key={idx}
            className={`carousel-item ${idx === 0 ? "active" : ""}`}
          >
            <div className="cards-wrapper d-flex justify-content-between">
              {chunk.map((job, i) => (
                <div
                  key={i}
                  className="card card-body mx-2"
                  style={{ flex: "1" }}
                >
                  <div className="first">
                    <div className="company-details">
                      <p>{job.companyName}</p>
                      <p>{job.designation || "Anonymous"}</p>
                      <p>
                        {job.payRangeStart} - {job.payRangeEnd}
                      </p>
                    </div>
                    <div className="company-logo">
                      <img src="images/monly.png" alt="Company Logo" />
                    </div>
                  </div>
                  <div className="second">
                    <p>{job.city}</p>
                    <p>{job.views} views</p>
                  </div>
                  <div className="third">
                    <p>{job.createdAt}</p>
                    <p>Posted By {job.user?.userName || "Unknown"}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Optional Carousel Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#jobCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#jobCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};
function Heading2() {
  return (
    <div className="lat-Job-hdng">
      <h3 className="h1 h-sm-2 h-md-3 h-lg-4">
        <span className="">Get Hired in 4 </span> <span>Quick Easy Steps</span>
      </h3>
      <p>
        The quickest and the most effective way to get hired by the top firm.
      </p>
    </div>
  );
}
function StepBox() {
  return (
    <section className="stepBoxParent">
      <div className="stepBox">
        <i className="fa-solid fa-user"></i>
        <p>Create an Account</p>
        <p>
          Join our vibrant community. Create your account and unlock boundless
          opportunities.
        </p>
      </div>
      <div className="stepBox">
        <i className="fa-solid fa-magnifying-glass"></i>
        <p>Search a Job</p>
        <p>
          Discover your ideal job. Our intuitive search feature makes job
          hunting effortless.
        </p>
      </div>
      <div className="stepBox">
        <i className="fa-solid fa-file"></i>
        <p>Upload CV/Resume</p>
        <p>
          Showcase your expertise. Upload your CV or resume and stand out to
          employers.
        </p>
      </div>
      <div className="stepBox">
        <i className="fa-solid fa-briefcase"></i>
        <p>Get a Job</p>
        <p>
          Achieve your career goals. Apply for jobs and embark on your next
          adventure.
        </p>
      </div>
    </section>
  );
}
function Heading3() {
  return (
    <div className="lat-Job-hdng">
      <h3 className="h1 h-sm-2 h-md-3 h-lg-4">
        <span className="">Find Your Dream Job </span>
        <span>Super Fast Ever</span>
      </h3>
      <p>
        We are here to help jobseekers connect with organizer and companies. We
        are provides the best opportunities to professional people.
      </p>
    </div>
  );
}
function Banner() {
  return (
    <div className="banner">
      <img src={banner} alt="" />
    </div>
  );
}
function Heading4() {
  return (
    <div className="lat-Job-hdng">
      <h3 className="h1 h-sm-2 h-md-3 h-lg-4">
        <span className="">Countless Career Options </span>
        <span>Are Waiting For You To Explore</span>
      </h3>
    </div>
  );
}
function StepBoxAuto() {
  return (
    <section className="stepBoxParent" id="stepBoxParent">
      <div className="stepBox">
        <i className="fa-solid fa-user"></i>
        <p>Marketing & Sales</p>
        <p>569 Jobs</p>
      </div>
      <div className="stepBox">
        <i className="fa-solid fa-magnifying-glass"></i>
        <p>Development</p>
        <p>378 Jobs</p>
      </div>
      <div className="stepBox">
        <i className="fa-solid fa-file"></i>
        <p>Art & Illustration</p>
        <p>154 Jobs</p>
      </div>
      <div className="stepBox">
        <i className="fa-solid fa-briefcase"></i>
        <p>Animation</p>
        <p>90 Jobs</p>
      </div>
    </section>
  );
}
function AnotherHero() {
  return (
    <section className="another-hero">
      <div className="another-hero-frame">
        <div>
          <img src={frame1} alt="" />
        </div>
        <div className="lat-Job-hdng">
          <h3 className="h1 h-sm-2 h-md-3 h-lg-4">
            <span className="">Connect with people </span>
            <span>Who Can Help</span>
          </h3>
        </div>
      </div>
      <div className="separate-frame"></div>
      <div className="another-hero-frame">
        <div>
          <img src={frame2} alt="" />
        </div>
        <div className="lat-Job-hdng">
          <h3 className="h1 h-sm-2 h-md-3 h-lg-4">
            <span className="">Post Your Job </span>{" "}
            <span>For Peple To See</span>
          </h3>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer">
        <div className="footer-first">
          <img src={footerLogo} alt="" />
          <p>
            HiringMine connects employer and job seekers, where employers are
            the source of the resources and the job seeker can find and apply
            for their targeted job.
          </p>
          <div>
            <h5>Follow Us</h5>
            <div>
              <i className="fa-brands fa-facebook"></i>
              <i className="fa-brands fa-whatsapp"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-linkedin"></i>
            </div>
          </div>
        </div>
        <div className="contact-footer">
          <p>Contact Us</p>
          <p>portal.hiringmine@gmail.com</p>
        </div>
      </div>
      <div className="separate"></div>
      <div className="bottom-footer">
        <p>Privacy Policy Terms and Condition</p>
        <p>Copyright HiringMine 2024. All Rights Reserved</p>
      </div>
    </footer>
  );
}
export {
  Header,
  Hero,
  HeroImage,
  Heading1,
  Slider,
  Heading2,
  StepBox,
  Heading3,
  Banner,
  Heading4,
  StepBoxAuto,
  AnotherHero,
  Footer,
};

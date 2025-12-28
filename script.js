const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src="logo.png" alt="Logo" />
      </div>

      <ul className="nav-links">
        <li>About Me</li>
        <li>Portfolio</li>
        <li>Services</li>
        <li>Blog</li>
      </ul>

      <button className="nav-btn">Book A Call </button>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="hero">
      <div className="side-strip">
        <span className="role">Product designer</span>
        <div className="v-line"></div>
        <span className="year">2024</span>
      </div>

      <div className="hero-left">
        <div className="stats">
          <div>
            <h3>+200</h3>
            <p>Project completed</p>
          </div>
          <div>
            <h3>+50</h3>
            <p>Startup raised</p>
          </div>
        </div>

        <h1>Hello</h1>
        <p className="subtitle">— It's Kiran a design wizard</p>

      </div>

      <div className="hero-right">
        <img src="bg.png" alt="Hero" />
      </div>
    </section>
  );
};

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

import "../styles/About.css";

function About() {
  return (
    <section className="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800"
          alt="Restaurant"
        />
      </div>

      <div className="about-content">

        <h4>About Us</h4>

        <h2>Welcome To Foodie Restaurant</h2>

        <p>
          We serve fresh, healthy and delicious food made with quality
          ingredients. Our goal is to make every customer happy with
          tasty meals and excellent service.
        </p>

        <button>Read More</button>

      </div>

    </section>
  );
}

export default About;
import "../styles/Home.css";

function Home() {
  return (
    <>
        <section className="home">

      <div className="home-content">

        <div className="left-content">

          <h4>Welcome To Foodie</h4>

          <h1>
            Taste The Best <br />
            Delicious Food
          </h1>

          <p>
            Enjoy fresh, healthy and delicious meals made with love.
            We serve quality food with the best ingredients to make
            every bite memorable.
          </p>

          <button>Order Now</button>

        </div>

        <div className="right-content">

          <img
            src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900"
            alt="Pizza"
          />

        </div>

      </div>

    </section>
    </>

    
  );
}

export default Home;
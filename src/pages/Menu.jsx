import "../styles/Menu.css";

function Menu() {
  return (
    <section className="menu">

      <h2>Our Menu</h2>

      <div className="menu-container">

        <div className="menu-card">
          <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500" alt="Pizza" />
          <h3>Pizza</h3>
          <p>₹299</p>
          <button>Order Now</button>
        </div>

        <div className="menu-card">
          <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" alt="Burger" />
          <h3>Burger</h3>
          <p>₹199</p>
          <button>Order Now</button>
        </div>

        <div className="menu-card">
          <img src="https://images.unsplash.com/photo-1600891964092-4316c288032e?w=500" alt="Pasta" />
          <h3>Pasta</h3>
          <p>₹249</p>
          <button>Order Now</button>
        </div>

        <div className="menu-card">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500" alt="Salad" />
          <h3>Salad</h3>
          <p>₹149</p>
          <button>Order Now</button>
        </div>

        <div className="menu-card">
          <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500" alt="Sandwich" />
          <h3>Sandwich</h3>
          <p>₹179</p>
          <button>Order Now</button>
        </div>

        <div className="menu-card">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500" alt="Chicken" />
          <h3>Chicken</h3>
          <p>₹399</p>
          <button>Order Now</button>
        </div>

      </div>

    </section>
  );
}

export default Menu;
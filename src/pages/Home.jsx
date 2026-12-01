
function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">FRESHLY BAKED. ALWAYS DELICIOUS.</p>
          <h1>Good Pizza.<br />Good Times.</h1>
          <p>
            Fresh ingredients, handcrafted recipes,
            and unforgettable flavours in every bite.
          </p>
          <a href="/order" className="primary-button">
            Order Your Pizza →
          </a>
        </div>
      </section>

      <section className="story">
        <h2>Our Story</h2>
        <p>
          We believe in good food and great experiences.
          Every pizza is prepared with fresh ingredients,
          delicious toppings and a whole lot of love.
        </p>

        <div className="story-grid">
          <div>
            <h3>Fresh Ingredients</h3>
            <p>Quality ingredients make every bite special.</p>
          </div>

          <div>
            <h3>Our Chefs</h3>
            <p>Our chefs bring passion to every pizza.</p>
          </div>

          <div>
            <h3>45 Min Delivery</h3>
            <p>Hot and delicious pizza delivered to you.</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;

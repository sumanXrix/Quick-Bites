import { Link } from 'react-router-dom';

function Hero() {

    return (
        <section className="hero">

            <div className="hero-container">

                <div className="hero-content">

                    <span className="hero-badge">
                        ⚡ Fast delivery at your doorstep
                    </span>


                    <h1>
                        Delicious food.
                        <br />

                        <span>
                            Delivered fast.
                        </span>
                    </h1>


                    <p>
                        Order your favourite meals from
                        Quick Bites and enjoy delicious food
                        without leaving your home.
                    </p>


                    <div className="hero-actions">

                        <Link to="/menu" className="btn btn-primary">
                            Order Now
                        </Link>


                        <Link to="/menu" 
                         className="btn btn-secondary">
                            Explore Menu
                        </Link>

                    </div>


                    <div className="hero-stats">

                        <div>
                            <strong>
                                30 min
                            </strong>

                            <span>
                                Average delivery
                            </span>
                        </div>


                        <div>
                            <strong>
                                4.8 ★
                            </strong>

                            <span>
                                Customer rating
                            </span>
                        </div>


                        <div>
                            <strong>
                                100+
                            </strong>

                            <span>
                                Delicious dishes
                            </span>
                        </div>

                    </div>

                </div>


                <div className="hero-visual">

                    <div className="hero-image-wrapper">

                        <div className="hero-circle"></div>

                        <div className="hero-food-emoji">
                            🍔
                        </div>

                    </div>


                    <div className="hero-floating-card delivery-card">

                        <span>
                            🛵
                        </span>

                        <div>
                            <strong>
                                Fast Delivery
                            </strong>

                            <small>
                                Under 30 minutes
                            </small>
                        </div>

                    </div>


                    <div className="hero-floating-card rating-card">

                        <span>
                            ⭐
                        </span>

                        <div>
                            <strong>
                                4.8/5
                            </strong>

                            <small>
                                10k+ reviews
                            </small>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}


export default Hero;
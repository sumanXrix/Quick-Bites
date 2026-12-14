import Hero from "../components/Hero"

function Home(){
    return(
        <>
        
        <Hero/>

        <section className="home-intro">

            <p className="section-label">Welcome to Quick Bites</p>
            <h2>
                Delicious Food,
                Delivered Quickly
            </h2>
            <p>
                Order your favourite meals
                from Quick Bites and enjoy
                fast delivery right to your door.
            </p>
            
        </section>
        
        
        </>
    );
}

export default Home;
import { useEffect, useState } from "react";
import { getFoods } from "../api/foodApi";

function ApiFoodList() {

    const [foods, setFoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchFoods = async () => {

            try {

                const data = await getFoods();

                setFoods(data);

            } catch (error) {

                setError(error.message);

            } finally {

                setLoading(false);

            }
        };

        fetchFoods();

    }, []);


    if (loading) {
        return <h2>Loading foods...</h2>;
    }


    if (error) {
        return <h2>{error}</h2>;
    }


    return (
        <div>
            <h1>Quick Bites Menu</h1>

            {foods.map((food) => (
                <div key={food._id}>

                    <h2>{food.name}</h2>

                    <p>₹{food.price}</p>

                    <p>{food.category}</p>

                    <p>{food.description}</p>

                </div>
            ))}
        </div>
    );
}

export default ApiFoodList;
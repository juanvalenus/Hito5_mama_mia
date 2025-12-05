import { useEffect, useState } from "react";
import CardPizza from "../components/CardPizza";


const Home = () => {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    const getPizzas = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/pizzas");
        const data = await res.json();
        setPizzas(data);
      } catch (error) {
        console.error("Error cargando pizzas:", error);
      }
    };

    getPizzas();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Nuestras Pizzas</h2>

      <div className="row mt-4">
        {pizzas.map((pizza) => (
          <div className="col-md-4 mb-4" key={pizza.id}>
            <CardPizza
              id={pizza.id}
              name={pizza.name}
              price={pizza.price}
              ingredients={pizza.ingredients}
              img={pizza.img}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;




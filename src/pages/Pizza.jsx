import { useEffect, useState } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    const getPizza = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/pizzas/p001");
        const data = await res.json();
        setPizza(data);
      } catch (error) {
        console.error("Error cargando pizza:", error);
      }
    };

    getPizza();
  }, []);

  if (!pizza) return <p>Cargando...</p>;

  return (
    <div className="container mt-4">
      <h2>{pizza.name}</h2>

      <img
        src={pizza.img}
        alt={pizza.name}
        className="img-fluid mb-4"
        style={{ maxWidth: "400px" }}
      />

      <p className="fw-bold fs-4">${pizza.price}</p>

      <h4>Ingredientes:</h4>
      <ul>
        {pizza.ingredients.map((ing, i) => (
          <li key={i}>{ing}</li>
        ))}
      </ul>

      <h4 className="mt-3">Descripción:</h4>
      <p>{pizza.desc}</p>

      <button className="btn btn-primary mt-3">Añadir al carrito</button>
    </div>
  );
};

export default Pizza;

import { useState } from "react";
import { pizzaCart } from "../data/pizzas";
import { formatNumber } from "../utils/formatNumber";

const Cart = () => {
  const [cart, setCart] = useState(pizzaCart);

  const increment = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrement = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="container my-5">
      <h2 className="mb-4">🛒 Carrito de Compras</h2>
      {cart.map((item) => (
        <div key={item.id} className="card mb-3 p-3 d-flex flex-row align-items-center">
          <img src={item.img} alt={item.name} style={{ width: "100px", height: "100px", objectFit: "cover" }} />
          <div className="ms-3 w-100">
            <h5>{item.name}</h5>
            <p>Precio unitario: ${formatNumber(item.price)}</p>
            <div className="d-flex align-items-center">
              <button className="btn btn-outline-secondary btn-sm me-2" onClick={() => decrement(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button className="btn btn-outline-secondary btn-sm ms-2" onClick={() => increment(item.id)}>+</button>
            </div>
          </div>
        </div>
      ))}
      <h4 className="text-end">Total: ${formatNumber(total)}</h4>
      <div className="text-end mt-3">
        <button className="btn btn-primary">Pagar</button>
      </div>
    </div>
  );
};

export default Cart;

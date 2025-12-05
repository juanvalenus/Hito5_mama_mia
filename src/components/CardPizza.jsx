const CardPizza = ({ id, name, price, ingredients, img }) => {
  return (
    <div className="card p-3 shadow-sm">
      <img src={img} alt={name} className="card-img-top" />

      <div className="card-body">
        <h5 className="card-title">{name}</h5>

        <ul>
          {ingredients.map((ing, i) => (
            <li key={i}>{ing}</li>
          ))}
        </ul>

        <p className="fw-bold">${price}</p>
      </div>
    </div>
  );
};

export default CardPizza;




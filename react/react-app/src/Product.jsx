import "./Product.css";
import Price from "./Price.jsx";

function Product({ tittle, idx }) {
  // const list = features.map((feature) => <li>{feature}</li>);
  // let Discount = Price > 3000;
  // let styles = { backgroundColor: Discount ? "pink " : null };

  let oldPrices = ["12,999", "15,999", "21,999", "99,999"];
  let newPrices = ["7,999", "26,999", "11,999", "64,999"];
  let Description = [
    ["8,000 DPI", "5 Programable Buttons"],
    ["intuitive surface", "desgin for ipads"],
    ["designed of ipad pro", "intuitive surface"],
    ["wireless", "optical orientations"],
  ];
  return (
    <div className="Product">
      <h3>{tittle}</h3>
      <p>{Description[idx][0]}</p>
      <p>{Description[idx][1]}</p>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}

export default Product;

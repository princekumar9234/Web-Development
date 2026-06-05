import Product from "./Product.jsx";

function ProductTab() {
  let styles = {
    display: "flex",
    flexwarp: "warp",
    justifyContent: "center",
    alignItems: "center",
  };
  //passing arrays to props.
  // let features = ["hi-tect", "durable", "fast"];

  //rendering array.
  // let features = [<li>"hi-tech"</li>, <li>"durable" </li>, <li>"fast"</li>];
  return (
    <div style={styles}>
      
      <Product tittle="Apple Pencils(2nd Gen)" idx={0} />
      <Product tittle="Zebronics Zeb-transfomer" idx={1} />
      <Product tittle="Logitech MX Master" idx={2} />
      <Product tittle="Intel i8-Core" idx={3} />
    </div>
  );
}

export default ProductTab;

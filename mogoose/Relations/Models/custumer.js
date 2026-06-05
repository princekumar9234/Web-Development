const mongoose = require("mongoose"); //require mongooses
const { Schema } = mongoose;

main()
  .then(() => {
    console.log("connection successful!");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationdemo");
}

const orderSchema = new Schema({
  item: String,
  price: Number,
});

//
const customerSchema = new Schema({
  name: String,
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});
const customer = mongoose.model("customer", customerSchema);
const Order = mongoose.model("Order", orderSchema);

const addcustomer = async () => {
  let cust1 = new customer({
    name: "ayush",
  });
  let order1 = await Order.findOne({ item: "chips" });
  let order2 = await Order.findOne({ item: "somasa" });

  cust1.orders.push(order1);
  cust1.orders.push(order2);

  let result = await cust1.save();
  console.log(result);

//   let data = await customer.find({});
//   console.log(data);
};
addcustomer();

// const addOrders = async () => {
//   let res = await Order.insertMany([
//     { item: "somasa", price: 10 },
//     { item: "chips", price: 5 },
//     { item: "Bread", price: 12 },
//   ]);
//   console.log(res);
// };

// addOrders();

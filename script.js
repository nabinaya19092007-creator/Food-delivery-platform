let orders = [
  { id: 1042, customer: "Priya S.", item: "Chicken Biryani", total: "Rs.299", status: "Out for Delivery" },
  { id: 1041, customer: "Arjun M.", item: "Margherita Pizza", total: "Rs.499", status: "Preparing" },
  { id: 1040, customer: "Divya K.", item: "Meals", total: "Rs.180", status: "Pending" }
];
function showOrders() {
  let box = document.getElementById("orders");
  box.innerHTML = "<h2>Orders</h2>" + orders.map(o => `<p>#${o.id} - ${o.customer} - ${o.item} - ${o.total} - <b>${o.status}</b> <button onclick="nextStatus(${o.id})">Next Status</button></p>`).join("");
}
function nextStatus(id) {
  let order = orders.find(o => o.id === id);
  if (order.status === "Pending") order.status = "Preparing";
  else if (order.status === "Preparing") order.status = "Out for Delivery";
  else if (order.status === "Out for Delivery") order.status = "Delivered";
  else alert("Already Delivered!");
  showOrders();
}
showOrders();
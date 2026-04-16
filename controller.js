const { v4: uuidv4 } = require("uuid");

let orders = [];

const PRICES = {
  Shirt: 10,
  Pants: 15,
  Saree: 40,
  Suit: 50,
};

exports.createOrder = (req, res) => {
  const { customerName, phone, garments } = req.body;

  let totalBill = 0;
  const processedGarments = garments.map((item) => {
    const price = PRICES[item.type] || 20;
    const subtotal = price * item.quantity;
    totalBill += subtotal;
    return { ...item, pricePerItem: price, subtotal };
  });

  const newOrder = {
    id: uuidv4(),
    customerName,
    phone,
    garments: processedGarments,
    totalBill,
    status: "RECEIVED",
    createdAt: new Date(),
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
};

exports.getOrders = (req, res) => {
  const { status, search } = req.query;
  let filtered = [...orders];

  if (status) {
    filtered = filtered.filter((o) => o.status === status.toUpperCase());
  }

  if (search) {
    filtered = filtered.filter(
      (o) =>
        o.customerName.toLowerCase().includes(search.toLowerCase()) ||
        o.phone.includes(search),
    );
  }

  res.json(filtered);
};

exports.updateStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const validStatuses = ["RECEIVED", "PROCESSING", "READY", "DELIVERED"];

  const order = orders.find((o) => o.id === id);
  if (!order) return res.status(404).json({ message: "Order not found" });

  if (!validStatuses.includes(status.toUpperCase())) {
    return res.status(400).json({ message: "Invalid status" });
  }

  order.status = status.toUpperCase();
  res.json(order);
};

exports.getDashboard = (req, res) => {
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalBill, 0);
  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  res.json({
    totalOrders: orders.length,
    totalRevenue,
    ordersPerStatus: statusCounts,
  });
};

const { read_file, write_file, generateId } = require("../helpers");

const getOrders = (req, res) => {
  const orders = read_file("orders.json");
  res.json(orders);
};

const createOrder = (req, res) => {
  const { azoIsmi, kitobNomi, buyurtmaSoni } = req.body;
  if (!azoIsmi || !kitobNomi || !buyurtmaSoni) {
    return res.status(400).json({ error: "Barcha maydonlarni to'ldiring!" });
  }
  const members = read_file("members.json");
  const books = read_file("books.json");

  const azo = members.find((m) => m.ismi === azoIsmi);
  if (!azo) return res.status(404).json({ error: "A'zo topilmadi!" });

  const kitob = books.find((b) => b.nomi === kitobNomi);
  if (!kitob) return res.status(404).json({ error: "Kitob topilmadi!" });

  if (kitob.mavjudNusxalar < buyurtmaSoni) {
    return res.status(400).json({ error: "Yetarli nusxa mavjud emas!" });
  }

  const bookIndex = books.findIndex((b) => b.nomi === kitobNomi);
  books[bookIndex].mavjudNusxalar -= buyurtmaSoni;
  write_file("books.json", books);

  const orders = read_file("orders.json");
  const yangiOrder = {
    id: generateId(),
    azoIsmi,
    kitobNomi,
    buyurtmaSanasi: new Date().toISOString(),
    buyurtmaSoni,
  };
  orders.push(yangiOrder);
  write_file("orders.json", orders);
  res.status(201).json(yangiOrder);
};

const deleteOrder = (req, res) => {
  let orders = read_file("orders.json");
  const index = orders.findIndex((o) => o.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Buyurtma topilmadi!" });
  orders.splice(index, 1);
  write_file("orders.json", orders);
  res.json({ message: "Buyurtma o'chirildi!" });
};

module.exports = { getOrders, createOrder, deleteOrder };

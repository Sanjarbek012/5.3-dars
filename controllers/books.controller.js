const { read_file, write_file, generateId } = require("../helpers");

const getBooks = (req, res) => {
  let books = read_file("books.json");
  const { muallif, janr } = req.query;
  if (muallif) books = books.filter((b) => b.muallif.toLowerCase().includes(muallif.toLowerCase()));
  if (janr) books = books.filter((b) => b.janri.toLowerCase() === janr.toLowerCase());
  res.json(books);
};

const createBook = (req, res) => {
  const { nomi, muallif, janri, yili, mavjudNusxalar } = req.body;
  if (!nomi || !muallif || !janri || !yili || !mavjudNusxalar) {
    return res.status(400).json({ error: "Barcha maydonlarni to'ldiring!" });
  }
  const books = read_file("books.json");
  const yangiKitob = { id: generateId(), nomi, muallif, janri, yili, mavjudNusxalar };
  books.push(yangiKitob);
  write_file("books.json", books);
  res.status(201).json(yangiKitob);
};

const updateBook = (req, res) => {
  const books = read_file("books.json");
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Kitob topilmadi!" });
  books[index] = { ...books[index], ...req.body };
  write_file("books.json", books);
  res.json(books[index]);
};

const deleteBook = (req, res) => {
  let books = read_file("books.json");
  const index = books.findIndex((b) => b.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Kitob topilmadi!" });
  books.splice(index, 1);
  write_file("books.json", books);
  res.json({ message: "Kitob o'chirildi!" });
};

module.exports = { getBooks, createBook, updateBook, deleteBook };
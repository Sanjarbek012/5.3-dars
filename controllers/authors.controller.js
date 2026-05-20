const { read_file, write_file, generateId } = require("../helpers");

const getAuthors = (req, res) => {
  const authors = read_file("authors.json");
  res.json(authors);
};

const createAuthor = (req, res) => {
  const { ismi, tugIlganYili, asosiyJanri } = req.body;
  if (!ismi || !tugIlganYili || !asosiyJanri) {
    return res.status(400).json({ error: "Barcha maydonlarni to'ldiring!" });
  }
  const authors = read_file("authors.json");
  const yangiMuallif = { id: generateId(), ismi, tugIlganYili, asosiyJanri };
  authors.push(yangiMuallif);
  write_file("authors.json", authors);
  res.status(201).json(yangiMuallif);
};

const updateAuthor = (req, res) => {
  const authors = read_file("authors.json");
  const index = authors.findIndex((a) => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Muallif topilmadi!" });
  authors[index] = { ...authors[index], ...req.body };
  write_file("authors.json", authors);
  res.json(authors[index]);
};

const deleteAuthor = (req, res) => {
  let authors = read_file("authors.json");
  const index = authors.findIndex((a) => a.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Muallif topilmadi!" });
  authors.splice(index, 1);
  write_file("authors.json", authors);
  res.json({ message: "Muallif o'chirildi!" });
};

module.exports = { getAuthors, createAuthor, updateAuthor, deleteAuthor };
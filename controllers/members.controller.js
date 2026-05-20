const { read_file, write_file, generateId } = require("../helpers");

const getMembers = (req, res) => {
  const members = read_file("members.json");
  res.json(members);
};

const createMember = (req, res) => {
  const { ismi, yoshi, azolikSanasi } = req.body;
  if (!ismi || !yoshi || !azolikSanasi) {
    return res.status(400).json({ error: "Barcha maydonlarni to'ldiring!" });
  }
  const members = read_file("members.json");
  const yangiAzo = { id: generateId(), ismi, yoshi, azolikSanasi };
  members.push(yangiAzo);
  write_file("members.json", members);
  res.status(201).json(yangiAzo);
};

const updateMember = (req, res) => {
  const members = read_file("members.json");
  const index = members.findIndex((m) => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "A'zo topilmadi!" });
  members[index] = { ...members[index], ...req.body };
  write_file("members.json", members);
  res.json(members[index]);
};

const deleteMember = (req, res) => {
  let members = read_file("members.json");
  const index = members.findIndex((m) => m.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "A'zo topilmadi!" });
  members.splice(index, 1);
  write_file("members.json", members);
  res.json({ message: "A'zo o'chirildi!" });
};

module.exports = { getMembers, createMember, updateMember, deleteMember };
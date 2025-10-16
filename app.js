const express= require('express');
const app=express();
const port=7000;
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", available: true },
  { id: 2, title: "Atomic Habits", author: "James Clear", available: true },
];
let users = [
  { id: 1, name: "Alice", subscribed: true, borrowed: [] },
  { id: 2, name: "Bob", subscribed: false, borrowed: [] },
];
app.get("/books", (r, s) => s.json(books));
app.post("/users/:id/subscribe", (r, s) => {
  const u = users.find(x => x.id == r.params.id);
  if (!u) return s.send("User not found");
  u.subscribed = true; s.send(`${u.name} subscribed`);
});
app.post("/borrow", (r, s) => {
  const { userId, bookId } = r.body;
  const u = users.find(x => x.id == userId), b = books.find(x => x.id == bookId);
  if (!u || !b) return s.send("Invalid IDs");
  if (!b.available) return s.send("Already borrowed");
  b.available = false; u.borrowed.push(b.title);
  s.send(`${u.name} borrowed ${b.title}`);
});
app.post("/return", (r, s) => {
  const { userId, bookId } = r.body;
  const u = users.find(x => x.id == userId), b = books.find(x => x.id == bookId);
  if (!u || !b) return s.send("Invalid IDs");
  b.available = true; u.borrowed = u.borrowed.filter(t => t != b.title);
  s.send(`${u.name} returned ${b.title}`);
});
app.get("/books/:id", (r, s) => {
  const b = books.find(x => x.id == r.params.id);
  b ? s.json(b) : s.send("Book not found");
});
app.get("/users/:id/history", (r, s) => {
  const u = users.find(x => x.id == r.params.id);
  u ? s.json(u.borrowed) : s.send("User not found");
});

app.listen(port,()=>{
    console.log("server created...");
})
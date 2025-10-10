import express, { Request, Response } from 'express';
import User from './common/models/user.model';

const app = express();
app.use(express.json());

app.get("/users", async (req : Request, res : Response) => {
  try {
    const users = await User.findAll();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

module.exports = app;
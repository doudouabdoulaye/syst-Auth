import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import { verifyToken } from "./middleware/authMiddleware.js";

dotenv.config();
const app = express();

app.use(express.json());

// Routes Auth
app.use("/auth", authRoutes);

// route protégée
app.get("/profile", verifyToken, (req, res) => {
  res.json({ message: "Bienvenue sur ton profil ", user: req.user });
});

// Lancer serveur
app.listen(process.env.PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${process.env.PORT}`);
});

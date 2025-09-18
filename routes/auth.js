import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import users from "../models/user.js";
dotenv.config();
const router = express.Router();

/**
 * @route POST /auth/register
 * @desc  Inscription utilisateur
 */
router.post("/register", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Champs obligatoires manquants " });
  }

  // Vérifier si l'email existe déjà
  const userExists = users.find((u) => u.email === email);
  if (userExists) {
    return res.status(400).json({ message: "Email déjà utilisé " });
  }

  // Hachage mot de passe
  const hashedPassword = await bcrypt.hash(password, 10);

  // Créer user
  const newUser = { id: Date.now(), username, email, password: hashedPassword };
  users.push(newUser);

  res.status(201).json({ message: "Utilisateur inscrit ", user: { username, email } });
});

/**
 * @route POST /auth/login
 * @desc  Connexion utilisateur
 */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Vérifier si l’utilisateur existe
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(400).json({ message: "Utilisateur non trouvé " });
  }

  // Vérifier le mot de passe
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Mot de passe incorrect " });
  }

  // Générer le token JWT
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES }
  );

  res.json({ message: "Connexion réussie ", token });
});

export default router;

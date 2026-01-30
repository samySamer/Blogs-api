import { Router } from "express";
import { register, login } from "./Auth.services.js";
const router = Router();
// Create User ( register)
router.post("/register", register);
// Login : POST + /login
router.post("/login", login);

export default router;

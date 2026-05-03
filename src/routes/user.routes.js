import { Router } from "express";
import {
  register,
  login,
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/user.controller.js";
import { verifyToken } from "../middleware/auth.js";
import { isAdmin }     from "../middleware/roles.js";

const router = Router();

// ── Públicas (sin token) ───────────────────────────────────────────────────
router.post("/register", register);
router.post("/login",    login);

// ── Autenticados (cualquier rol) ───────────────────────────────────────────
// GET  /api/users       → lista todos los usuarios
// GET  /api/users/:id   → detalle de un usuario por ID
router.get("/",    verifyToken, getUsers);
router.get("/:id", verifyToken, getUser);

// ── Solo ADMIN ─────────────────────────────────────────────────────────────
// POST   /api/users       → admin crea un usuario con rol personalizado
// PUT    /api/users/:id   → editar cualquier usuario
// DELETE /api/users/:id   → eliminar usuario
router.post("/",       verifyToken, isAdmin, register);
router.put("/:id",     verifyToken, isAdmin, updateUser);
router.delete("/:id",  verifyToken, isAdmin, deleteUser);

export default router;

import { pool } from "../config/db.js";
import bcrypt from "bcryptjs";

// MySQL usa ? como placeholder (no $1, $2 como PostgreSQL)
// pool.execute() retorna [rows, fields] — siempre desestructuramos [rows]

export const createUser = async ({ name, email, password, role }) => {
  const hashed = await bcrypt.hash(password, 10);
  const [result] = await pool.execute(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, hashed, role || "CLIENTE"]
  );
  const [rows] = await pool.execute("SELECT id, name, email, role FROM users WHERE id = ?", [result.insertId]);
  return rows[0];
};

export const loginUser = async ({ email, password }) => {
  const [rows] = await pool.execute(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );
  const user = rows[0];
  if (!user) throw new Error("Usuario no encontrado");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Contraseña incorrecta");

  return user;
};

export const getAllUsers = async () => {
  const [rows] = await pool.execute(
    "SELECT id, name, email, role, created_at FROM users"
  );
  return rows;
};

export const getUserById = async (id) => {
  const [rows] = await pool.execute(
    "SELECT id, name, email, role, created_at FROM users WHERE id = ?",
    [id]
  );
  if (!rows[0]) throw new Error("Usuario no encontrado");
  return rows[0];
};

export const updateUserById = async (id, { name, email }) => {
  await pool.execute(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id]
  );
  const [rows] = await pool.execute(
    "SELECT id, name, email, role FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};

export const deleteUserById = async (id) => {
  await pool.execute("DELETE FROM users WHERE id = ?", [id]);
  return { msg: "Usuario eliminado correctamente" };
};

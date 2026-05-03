import * as service from "../services/user.service.js";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const user = await service.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const user = await service.loginUser(req.body);

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(400).json({ msg: error.message });
  }
};

export const getUsers = async (_req, res) => {
  try {
    const users = await service.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const getUser = async (req, res) => {
  try {
    const user = await service.getUserById(req.params.id);
    res.json(user);
  } catch (error) {
    res.status(404).json({ msg: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const user = await service.updateUserById(req.params.id, req.body);
    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const result = await service.deleteUserById(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

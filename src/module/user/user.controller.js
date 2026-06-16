import { Router } from "express";
import {
  signup,
  login,
  userUpdate,
  getUserByid,
  deleteUser,
} from "./user.service.js";

import { auth } from "../../common/middleware/auth.js";

const router = Router();

// question 1

router.post("/signup", async (req, res) => {
  try {
    const user = await signup(req.body);

    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 2

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await login(
      email,
      password
    );

    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 3

router.patch("/", auth, async (req, res) => {
  try {
    const user = await userUpdate(
      req.user.userId,
      req.body
    );

    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 4

router.delete("/", auth, async (req, res) => {
  try {
    const user = await deleteUser(
      req.user.userId
    );

    res.status(200).json(user);
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// question 5

router.get("/", auth, async (req, res) => {
  try {
    const user = await getUserByid(
      req.user.userId
    );

    res.status(200).json(user);
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
});

export default router;
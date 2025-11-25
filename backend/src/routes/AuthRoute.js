import express from "express";

const router = express.Router();

router.get("/signup", (req, res) => {
  res.send("signup Request");
});

router.get("/login", (req, res) => {
  res.send("Login Request");
});

router.get("/logout", (req, res) => {
  res.send("Logout Request");
});

export default router;

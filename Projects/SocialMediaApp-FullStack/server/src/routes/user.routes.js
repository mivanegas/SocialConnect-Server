const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const { isAuthenticated, isProfileOwner } = require("../middlewares/auth");

const {
  fetchUsers,
  signupUser,
  signinUser,
  signoutUser,
  updateUser,
  deleteUser,
  getCurrentUser,
} = require("../controllers/user.controllers");

// READ
router.get("/", isAuthenticated, fetchUsers);
router.get("/current-user", isAuthenticated, getCurrentUser);

// CREATE
router.post("/signup", upload.single("profilePic"), signupUser);
router.post("/signin", signinUser);
router.post("/signout", isAuthenticated, signoutUser);

// UPDATE
router.patch("/:id", isAuthenticated, isProfileOwner, updateUser);

// DELETE
router.delete("/:id", isAuthenticated, isProfileOwner, deleteUser);

module.exports = router;

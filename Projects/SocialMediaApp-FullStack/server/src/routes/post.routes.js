const express = require("express");
const router = express.Router();
const { isAuthenticated, isPostAuthor } = require("../middlewares/auth");

const {
  fetchPosts,
  createPost,
  updatePost,
  deletePost,
  togglePostLike,
} = require("../controllers/post.controllers");

router.use(isAuthenticated);

// READ
router.get("/", fetchPosts);

// CREATE
router.post("/", createPost);

// UPDATE
router.patch("/:id", isPostAuthor, updatePost);

// DELETE
router.delete("/:id", isPostAuthor, deletePost);

// For Likes
router.post("/:id/like-toggle", togglePostLike);

module.exports = router;

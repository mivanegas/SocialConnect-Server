const express = require("express");
const router = express.Router();
const {
  isAuthenticated,
  isCommentAuthor,
  isCommentOrPostAuthor,
} = require("../middlewares/auth");

const {
  fetchComments,
  createComment,
  updateComment,
  deleteComment,
} = require("../controllers/comment.controllers");

router.use(isAuthenticated);

// READ
router.get("/", fetchComments);

// CREATE
router.post("/", createComment);

// UPDATE
router.patch("/:id", isCommentAuthor, updateComment);

// DELETE
router.delete("/:id", isCommentOrPostAuthor, deleteComment);

module.exports = router;

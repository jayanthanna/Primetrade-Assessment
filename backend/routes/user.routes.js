const express = require("express");
const { param } = require("express-validator");
const {
  getUsers,
  getUserById,
  promoteToAdmin,
} = require("../controllers/user.controller");
const { authenticate, authorize } = require("../middleware/auth.middleware");

const router = express.Router();

router.use(authenticate);
router.use(authorize("admin"));

router.get("/", getUsers);

router.put(
  "/:id/promote",
  [param("id").isMongoId().withMessage("Invalid user ID")],
  promoteToAdmin
);

router.get(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid user ID")],
  getUserById
);

module.exports = router;

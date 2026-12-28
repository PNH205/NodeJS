// Routes: nối đường dẫn với controller
const express = require("express");
const controller = require("../controllers/bookController");
const validateBook = require("../middleware/validateBook");

const router = express.Router();

router.param("id", controller.loadBook);

router.get("/", controller.index);
router.post("/", validateBook, controller.rejectInvalid, controller.create);
// Đặt trước /:id để "new" không bị hiểu là mã sách
router.get("/new", controller.createForm);
router.get("/:id", controller.show);
router.post("/:id", validateBook, controller.rejectInvalid, controller.update);
router.get("/:id/edit", controller.editForm);
router.post("/:id/delete", controller.remove);

module.exports = router;

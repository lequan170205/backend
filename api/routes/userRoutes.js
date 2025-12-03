const userController = require("../controllers/userController");
const { verifyToken, verifyAdmin } = require("../middleware/auth");

module.exports = function (app) {
  app
    .route("/api/users")
    .get(verifyToken, verifyAdmin, userController.getAllUsers)
    .post(verifyToken, verifyAdmin, userController.createUser);

  app
    .route("/api/users/:userId")
    .get(verifyToken, verifyAdmin, userController.getUserById)
    .put(verifyToken, verifyAdmin, userController.updateUser)
    .delete(verifyToken, verifyAdmin, userController.deleteUser);
};

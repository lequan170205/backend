const vocabBuilder = require("../controllers/vocabControllers");
const { verifyToken } = require("../middleware/auth");

module.exports = function (app) {
  app
    .route("/api/words")
    .get(verifyToken, vocabBuilder.list_All_Words)
    .post(verifyToken, vocabBuilder.create_a_word);

  app
    .route("/api/words/:wordId")
    .get(verifyToken, vocabBuilder.read_a_word)
    .put(verifyToken, vocabBuilder.update_a_word)
    .delete(verifyToken, vocabBuilder.delete_a_word);
};

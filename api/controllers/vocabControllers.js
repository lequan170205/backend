const mongoose = require("mongoose");
const Vocab = require("../models/vocabModel");

// List all words
exports.list_All_Words = async (req, res) => {
  try {
    const words = await Vocab.find({});
    res.json(words);
  } catch (err) {
    res.status(500).send(err);
  }
};

// Create a new word
exports.create_a_word = async (req, res) => {
  try {
    const newWord = new Vocab(req.body);
    const word = await newWord.save();
    res.json(word);
  } catch (err) {
    res.status(500).send(err);
  }
};

// Read a word
exports.read_a_word = async (req, res) => {
  try {
    const word = await Vocab.findById(req.params.wordId);
    res.json(word);
  } catch (err) {
    res.status(500).send(err);
  }
};

// Update a word
exports.update_a_word = async (req, res) => {
  try {
    const word = await Vocab.findOneAndUpdate(
      { id: req.params.wordId },
      req.body,
      { new: true }
    );
    res.json(word);
  } catch (err) {
    res.status(500).send(err);
  }
};

// Delete a word
exports.delete_a_word = async (req, res) => {
  try {
    await Vocab.deleteOne({ id: req.params.wordId });
    res.json({ message: "Word successfully deleted", id: req.params.wordId });
  } catch (err) {
    res.status(500).send(err);
  }
};

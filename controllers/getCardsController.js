import Card from "../models/card.js";

// GET all cards
export const getAllCards = async (req, res) => {
  try {
    const cards = await Card.find();

    res.status(200).json({
      success: true,
      count: cards.length,
      data: cards,
    });
  } catch (error) {
    console.error("Get all cards error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching cards",
    });
  }
};

// GET single card by ID
export const getCardById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Card ID is required",
      });
    }

    const card = await Card.findById(id);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    res.status(200).json({
      success: true,
      data: card,
    });
  } catch (error) {
    console.error("Get card error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while fetching card",
    });
  }
};
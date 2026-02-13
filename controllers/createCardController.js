import Card from "../models/card.js";

export const createCard = async (req, res) => {
  try {
    const { suit, value, color, imageUrl } = req.body;

    // Basic validation
    if (!suit || !value || !color) {
      return res.status(400).json({
        success: false,
        message: "suit, value, and color are required",
      });
    }

    const card = await Card.create({
      suit,
      value,
      color,
      imageUrl,
    });

    res.status(201).json({
      success: true,
      message: "Card created successfully",
      data: card,
    });
  } catch (error) {
    console.error("Create card error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while creating card",
    });
  }
};
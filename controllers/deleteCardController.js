import Card from "../models/card.js";

export const deleteCard = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Card ID is required",
      });
    }

    const card = await Card.findByIdAndDelete(id);

    if (!card) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Card deleted successfully",
      data: card,
    });
  } catch (error) {
    console.error("Delete card error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while deleting card",
    });
  }
};
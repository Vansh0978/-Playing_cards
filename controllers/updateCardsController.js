import Card from "../models/card.js";
import mongoose from "mongoose";

export const updateCard = async (req, res) => {
  try {
    const { id } = req.params;
    const { suit, value, color, imageUrl } = req.body;

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Card ID",
      });
    }

    const updatedCard = await Card.findByIdAndUpdate(
      id,
      { suit, value, color, imageUrl },
      { new: true, runValidators: true }
    );

    if (!updatedCard) {
      return res.status(404).json({
        success: false,
        message: "Card not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Card updated successfully",
      data: updatedCard,
    });
  } catch (error) {
    console.error("Update card error:", error.message);
    res.status(500).json({
      success: false,
      message: "Server error while updating card",
    });
  }
};
import mongoose from "mongoose";

const cardSchema = new mongoose.Schema(
  {
    suit: {
      type: String,
      required: true,
      enum: ["Hearts", "Diamonds", "Clubs", "Spades"],
    },
    value: {
      type: String,
      required: true,
      enum: [
        "A", "2", "3", "4", "5", "6", "7",
        "8", "9", "10", "J", "Q", "K",
      ],
    },
    color: {
      type: String,
      required: true,
      enum: ["Red", "Black"],
    },
    imageUrl: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const Card = mongoose.model("Card", cardSchema);

export default Card;
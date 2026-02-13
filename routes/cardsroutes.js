import express from "express";

import { createCard } from "../controllers/createCardController.js";
import { getAllCards, getCardById } from "../controllers/getCardsController.js";
import { updateCard } from "../controllers/updateCardsController.js";
import { deleteCard } from "../controllers/deleteCardController.js";

const router = express.Router();

// CREATE card
router.post("/", createCard);

// GET all cards
router.get("/", getAllCards);

// GET single card
router.get("/:id", getCardById);

// UPDATE card
router.put("/:id", updateCard);

// DELETE card
router.delete("/:id", deleteCard);

export default router;
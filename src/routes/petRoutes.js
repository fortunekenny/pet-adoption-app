import express from "express";
const router = express.Router();

import PetController from "../controllers/petController.js";

const petController = new PetController();

router.get("/pets", (req, res) => petController.getAllPets(req, res));
router.get("/pets/:id", (req, res) => petController.getPetById(req, res));
router.post("/pets", (req, res) => petController.createPet(req, res));
router.put("/pets/:id", (req, res) => petController.updatePet(req, res));
router.delete("/pets/:id", (req, res) => petController.deletePet(req, res));

export default router;

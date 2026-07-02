import express from "express";
const router = express.Router();

import AdoptController from "../controllers/adoptController.js";
import AdoptAppClass from "../classes/adoptAppClass.js";

const adoptAppClass = new AdoptAppClass();
const adoptApplicationController = new AdoptController(adoptAppClass);


router.get("/applications", (req, res) =>
  adoptApplicationController.findAllApplications(req, res),
);
router.get("/applications/:id", (req, res) =>
  adoptApplicationController.getApplicationById(req, res),
);
router.post("/applications", (req, res) =>
  adoptApplicationController.submitApplication(req, res),
);
router.put("/applications/:id", (req, res) =>
  adoptApplicationController.updateApplication(req, res),
);
router.delete("/applications/:id", (req, res) =>
  adoptApplicationController.deleteApplication(req, res),
);

export default router;

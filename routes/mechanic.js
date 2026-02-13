/*
    instruction: setup the routes for the mechanic entity according to the following requirements:
    - `GET /mechanics`: List all mechanics
    - `GET /mechanics/:id`: Get a specific mechanic by its id
    - `POST /mechanics`: Add a new mechanic
    - `PUT /mechanics/:id`: Update a mechanic
    - `DELETE /mechanics/:id`: Delete a mechanic
*/

const express = require("express");
const router = express.Router();
const {
  getMechanics,
  getMechanic,
  AddNewMechanic,
  updateMechanic,
  deleteMechanic,
} = require("../controllers/mechanic");

router.get("/", getMechanics);
router.get("/:id", getMechanic);
router.post("/", AddNewMechanic);
router.put("/:id", updateMechanic);
router.delete("/:id", deleteMechanic);

module.exports = router;

/*
    instruction: setup the vehicle routes according to the following requirements:
    - `GET /vehicles`: List all vehicles with sorting, pagination and filtering
    - `GET /vehicles/:id`: Get a specific vehicle by its id
    - `POST /vehicles`: Add a new vehicle
    - `PUT /vehicles/:id`: Update a vehicle
    - `DELETE /vehicles/:id`: Delete a vehicle
*/
const express = require("express");
const router = express.Router();
const {
  getVehicle,
  getVehicles,
  AddNewVehicle,
  updateVehicle,
  deleteVehicle,
} = require("../controllers/vehicle");

router.get("/", getVehicles);
router.get("/:id", getVehicle);
router.post("/", AddNewVehicle);
router.put("/:id", updateVehicle);
router.delete("/:id", deleteVehicle);

module.exports = router;

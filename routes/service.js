/*
    instruction: This file defines the routes for managing service records.
    - `GET /services?vehicle=xxx`: Get all service records for a specific vehicle
    - `POST /services`: Create a new service record for a vehicle
*/

const express = require("express");
const router = express.Router();
const {
  getServicesByVehicle,
  createService,
} = require("../controllers/service");

router.get("/", getServicesByVehicle);

router.post("/", createService);

module.exports = router;

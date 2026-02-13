/*
    instruction: setup the controller functions to handle service records
    - getServicesByVehicle - Retrieve all service records for a specific vehicle (use `populate()` to get vehicle details)
    - createService - Create a new service record for a vehicle (ensure no duplicate service records for the same email and vehicle)
*/

const Service = require("../models/service");
const vehicle = require("../models/vehicle");

const getServicesByVehicle = async (vehicle) => {
  let filter = {};

  if (vehicle) {
    filter.vehicle = vehicle;
  }
  return await Service.find(filter).populate("vehicle");
};

const createService = async (req, res) => {
  try {
    const { vehicle, email } = req.body;

    const existingService = await Service.findOne({ vehicle, email });
    if (existingService) {
      return res.status(400).json({
        message: "This email is already registered for this vehicle.",
      });
    }

    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getServicesByVehicle,
  createService,
};

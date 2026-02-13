/*
    Instruction: setup the vehicle controller with the following functions:
    - getVehicles - Retrieve all vehicles (use `populate()` to get mechanic details)
    - getVehicle - Retrieve a specific vehicle (use `populate()` to get mechanic details)
    - AddNewVehicle - Add a new vehicle
    - updateVehicle - Update a vehicle
    - deleteVehicle - Delete a vehicle
*/

const Vehicle = require("../models/vehicle");

const getVehicles = async (req, res) => {
  try {
    const {
      type,
      sortBy = "appointmentDate",
      sort = "asc",
      page = 1,
      limit = 10,
    } = req.query;

    const parsedPage = Math.max(parseInt(page) || 1, 1);
    const parsedLimit = Math.max(parseInt(limit) || 10, 1);
    const skip = (parsedPage - 1) * parsedLimit;

    // Filtering
    const filter = {};
    if (type) {
      filter.type = type;
    }

    // Sorting (only allow title or date)
    let sortOption = {};
    if (["plateNumber", "appointmentDate"].includes(sortBy)) {
      sortOption[sortBy] = sort === "desc" ? -1 : 1;
    }

    const vehicle = await Vehicle.find(filter)
      .populate("mechanic")
      .sort(sortOption)
      .skip(skip)
      .limit(parsedLimit);

    res.json(vehicle);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getVehicle = async (req, res) => {
  try {
    const vehicle = await vehicle
      .findById(req.params.id)
      .populate("mechanic", "name specialization contact");
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.json(vehicle);
  } catch (error) {
    res.status(400).json({ message: "Invalid vehicle ID" });
  }
};

/**
 * ADD a new vehicle
 */
const AddNewVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.create(req.body);
    res.status(201).json(vehicle);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * UPDATE an vehicle
 */
const updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.json(vehicle);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * DELETE an  vehicle
 */
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }
    res.json({ message: "Vehicle deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid event ID" });
  }
};

module.exports = {
  getVehicles,
  getVehicle,
  AddNewVehicle,
  updateVehicle,
  deleteVehicle,
};

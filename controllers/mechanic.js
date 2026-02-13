/*
    instruction: setup the mechanic controller with the following functions:
    - getMechanics - Retrieve all mechanics
    - getMechanic - Retrieve a specific mechanic
    - AddNewMechanic - Add a new mechanic
    - updateMechanic - Update a mechanic
    - deleteMechanic - Delete a mechanic
*/
const Mechanic = require("../models/mechanic");

/**
 * GET all mechanics
 */
const getMechanics = async (req, res) => {
  try {
    const mechanics = await Mechanic.find();
    res.json(mechanics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * GET a single mechanics by ID
 */
const getMechanic = async (req, res) => {
  try {
    const mechanics = await Mechanic.findById(req.params.id);
    if (!mechanics) {
      return res.status(404).json({ message: "Mechanic not found" });
    }
    res.json(mechanics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ADD a new mechanics
 */
const AddNewMechanic = async (req, res) => {
  try {
    const mechanics = await Mechanic.create(req.body);
    res.status(201).json(mechanics);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * UPDATE an mechanics
 */
const updateMechanic = async (req, res) => {
  try {
    const updateMechanic = await Mechanic.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!updateMechanic) {
      return res.status(404).json({ message: "Mechanic not found" });
    }

    res.json(updateMechanic);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * DELETE an mechanics
 */
const deleteMechanic = async (req, res) => {
  try {
    const deleteMechanic = await Mechanic.findByIdAndDelete(req.params.id);
    if (!deleteMechanic) {
      return res.status(404).json({ message: "Mechanic not found" });
    }
    res.json({ message: "Mechanic deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMechanics,
  getMechanic,
  AddNewMechanic,
  updateMechanic,
  deleteMechanic,
};

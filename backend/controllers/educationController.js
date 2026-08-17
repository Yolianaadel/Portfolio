const Education = require('../models/Education');

const getEducations = async (req, res, next) => {
  try {
    const educations = await Education.find().sort({ startDate: -1 });
    res.json(educations);
  } catch (err) {
    next(err);
  }
};

const createEducation = async (req, res, next) => {
  try {
    const education = await Education.create(req.body);
    res.status(201).json(education);
  } catch (err) {
    next(err);
  }
};

const updateEducation = async (req, res, next) => {
  try {
    const education = await Education.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!education) return res.status(404).json({ message: 'Not Found' });
    res.json(education);
  } catch (err) {
    next(err);
  }
};

const deleteEducation = async (req, res, next) => {
  try {
    const education = await Education.findByIdAndDelete(req.params.id);
    if (!education) return res.status(404).json({ message: ' Not Found ' });
    res.json({ message: 'Deleted sucssefully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getEducations, createEducation, updateEducation, deleteEducation };

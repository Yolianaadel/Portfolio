const About = require('../models/About');

const getAbout = async (req, res, next) => {
  try {
    const about = await About.findOne();
    res.json(about);
  } catch (err) {
    next(err);
  }
};

const upsertAbout = async (req, res, next) => {
  try {
    let about = await About.findOne();
    if (about) {
      about = await About.findByIdAndUpdate(about._id, req.body, {
        new: true,
        runValidators: true,
      });
    } else {
      about = await About.create(req.body);
    }
    res.json(about);
  } catch (err) {
    next(err);
  }
};

module.exports = { getAbout, upsertAbout };

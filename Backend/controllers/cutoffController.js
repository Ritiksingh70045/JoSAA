import Cutoff from "../models/Cutoff.js";

export const addCutoff = async (req, res) => {
  try {
    const cutoff = new Cutoff(req.body);
    await cutoff.save();

    res.status(201).json({
      success: true,
      message: "Cutoff data inserted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const filterCutoffs = async (req, res) => {
  try {
    const {
      round,
      year,
      collegeType,
      branch,
      gender,
      category,
      quota,
    } = req.body;

    const query = {
      round,
      year,
      collegeType,
      branch,
      gender,
      category,
      quota,
    };

    const results = await Cutoff.find(query);

    res.status(200).json({
      success: true,
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

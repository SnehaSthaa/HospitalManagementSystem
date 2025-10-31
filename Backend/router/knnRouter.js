import express from "express";
import { predictAppointmentTime } from "../utils/knn.js";

const router = express.Router();

router.post("/predict", async (req, res) => {
  try {
    const { department, doctor, date } = req.body;

    const day = new Date(date).toLocaleString("en-US", { weekday: "long" });
    const result = await predictAppointmentTime(department, doctor, day);

    res.status(200).json({
      success: true,
      suggested_time: result,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

export default router;

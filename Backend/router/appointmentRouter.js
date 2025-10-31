import express from "express";
import {deleteAppointment, getAllAppointments, postAppointment, updateAppointmentStatus } from "../controllers/appointmentController.js";
import {isAdminAuthenticated,isPatientAuthenticated}  from "../middlewares/auth.js"; 
import { getAppointmentsCount } from "../controllers/appointmentController.js";
import { getDoctorsCount } from "../controllers/userController.js";

const router=express.Router();
router.post("/post",isPatientAuthenticated ,postAppointment);
router.get("/getall",isAdminAuthenticated , getAllAppointments);
router.put("/update/:id",isAdminAuthenticated , updateAppointmentStatus);
router.delete("/delete/:id",isAdminAuthenticated , deleteAppointment);
router.get("/count", isAdminAuthenticated, getAppointmentsCount);
router.get("/doctors/count", isAdminAuthenticated, getDoctorsCount);

export default router;
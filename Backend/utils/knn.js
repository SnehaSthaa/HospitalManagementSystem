import KNN from "ml-knn";
import Appointment from "../models/appointmentSchema.js";

const encode = (values) => {
  const unique = [...new Set(values)];
  const map = new Map(unique.map((v, i) => [v, i]));
  return { encoded: values.map(v => map.get(v)), map };
};

export const predictAppointmentTime = async (department, doctorName, day) => {
  try {
    const appointments = await Appointment.find();

    if (!appointments.length) return "No data available";

    // Prepare training data
    const X = appointments.map(a => [
      a.department,
      `${a.doctor.firstName} ${a.doctor.lastName}`,
      new Date(a.appointment_date).toLocaleString("en-US", { weekday: "long" })
    ]);
    const y = appointments.map(a =>
      new Date(a.appointment_date).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    );

    const depEnc = encode(X.map(x => x[0]));
    const docEnc = encode(X.map(x => x[1]));
    const dayEnc = encode(X.map(x => x[2]));

    const encodedX = depEnc.encoded.map((_, i) => [
      depEnc.encoded[i],
      docEnc.encoded[i],
      dayEnc.encoded[i],
    ]);

    const knn = new KNN(encodedX, y, { k: 3 });

    const depIdx = depEnc.map.get(department);
    const docIdx = docEnc.map.get(doctorName);
    const dayIdx = dayEnc.map.get(day);

    if (depIdx === undefined || docIdx === undefined || dayIdx === undefined)
      return "Not enough data for prediction";

    const prediction = knn.predict([[depIdx, docIdx, dayIdx]]);
    return prediction[0];
  } catch (error) {
    console.error("KNN Prediction Error:", error);
    return "Prediction failed";
  }
};

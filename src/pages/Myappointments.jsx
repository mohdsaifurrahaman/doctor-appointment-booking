import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Myappointments = () => {
  const { backendUrl, token, getDoctorsData} = useContext(AppContext);

  const [appointments, setAppointments] = useState([]);

  const months = [
    "",
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_");
    return (
      dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2]
    );
  };

  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: { token },
      });

      if (data.success) {
        setAppointments(data.appointments.reverse());
        console.log(data.appointments);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/cancel-appointment",
        { appointmentId },
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        getUserAppointments();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      getUserAppointments();
      getDoctorsData()
    }
  }, [token]);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <p className="text-xl font-bold mb-6 text-center">My Appointments</p>
      <div className="space-y-6">
        {appointments.map((item, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row gap-4 p-4 border rounded-md shadow-md bg-white"
          >
            <div className="w-full sm:w-1/3">
              <img
                className="w-full h-auto rounded-md"
                src={item.docData.image}
                alt={item.docData.name}
              />
            </div>
            <div className="w-full sm:w-2/3 flex flex-col gap-2">
              <p className="text-lg font-semibold">{item.docData.name}</p>
              <p className="text-gray-600">{item.docData.speciality}</p>
              <p className="text-gray-500">Address:</p>
              <p className="text-gray-600">{item.docData.address.line1}</p>
              <p className="text-gray-600">{item.docData.address.line2}</p>
              <p className="text-gray-600">
                <span className="font-semibold">Date & Time:</span>{" "}
                {slotDateFormat(item.slotDate)} | {item.slotTime}
              </p>
            </div>
            <div className="flex flex-col gap-3 items-center justify-center h-full mt-4">
              {!item.cancelled && !item.isCompleted && (
                <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-all duration-300">
                  Pay Online
                </button>
              )}
              {!item.cancelled && !item.isCompleted && (
                <button
                  onClick={() => cancelAppointment(item._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-all duration-300 mt-2"
                >
                  Cancel Appointment
                </button>
              )}
              {item.cancelled && !item.isCompleted && <button className="sm:min-w-48 py-2 border border-red-500 rounded text-red-500">Appointment Cancelled</button>}
              {item.isCompleted && <button className="sm:min-w-48 py-2 border border-green-500 rounded text-green-500">Completed</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Myappointments;

import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useTranslation } from "react-i18next";
import RelatedDoctors from "../components/RelatedDoctors";

const Appointment = () => {
  const { t } = useTranslation();
  const { docId } = useParams();
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } = useContext(AppContext);
  const daysOfWeek = [t("SUN"), t("MON"), t("TUE"), t("WED"), t("THU"), t("FRI"), t("SAT")];
  const navigate = useNavigate();
  
  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  useEffect(() => {
    const fetchDocInfo = async () => {
      const doc = doctors.find((doc) => doc._id === docId);
      setDocInfo({ ...doc, slots_booked: doc?.slots_booked || {} });
    };
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(() => {
    if (docInfo) {
      generateAvailableSlots();
    }
  }, [docInfo]);

  const generateAvailableSlots = () => {
    let today = new Date();
    let slots = [];
    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);
      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (i === 0) {
        currentDate.setHours(Math.max(currentDate.getHours() + 1, 10));
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        let slotDate = `${currentDate.getDate()}_${currentDate.getMonth() + 1}_${currentDate.getFullYear()}`;
        let isSlotAvailable = !(docInfo.slots_booked[slotDate]?.includes(formattedTime));
        
        if (isSlotAvailable) {
          timeSlots.push({ dateTime: new Date(currentDate), time: formattedTime });
        }
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }
      slots.push(timeSlots);
    }
    setDocSlots(slots);
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn(t("Login to Book Appointment"));
      return navigate("/login");
    }
    try {
      const date = docSlots[slotIndex][0].dateTime;
      const slotDate = `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;
      
      const { data } = await axios.post(
        `${backendUrl}/api/user/book-appointment`,
        { docId, slotDate, slotTime },
        { headers: { token } }
      );
      
      if (data.success) {
        toast.success(t(data.message));
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(t(data.message));
      }
    } catch (error) {
      toast.error(t(error.message));
    }
  };

  return (
    docInfo && (
      <div className="p-4 max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row gap-4">
          <img className="bg-primary w-full sm:max-w-72 rounded-lg" src={docInfo.image} alt="Doctor" />
          <div className="flex-1 border border-gray-400 rounded-lg p-6 bg-white">
            <p className="text-2xl font-medium">{docInfo.name}</p>
            <p className="text-sm text-gray-600">{docInfo.degree} - {docInfo.speciality}</p>
            <p className="text-sm text-gray-500 mt-3">{t("About")}: {docInfo.about}</p>
            <p className="text-gray-500 font-medium mt-4">{t("Appointment fee")}: {currencySymbol}{docInfo.fees}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="font-medium text-gray-700">{t("Booking Slots")}</p>
          <div className="flex gap-3 items-center overflow-x-auto mt-4">
            {docSlots.map((item, index) => (
              <div key={index} onClick={() => setSlotIndex(index)}
                className={`text-center py-2 px-4 min-w-16 rounded-lg cursor-pointer ${slotIndex === index ? "bg-primary text-white" : "border border-gray-300"}`}>  
                <p className="font-bold">{item[0] && daysOfWeek[item[0].dateTime.getDay()]}</p>
                <p>{item[0] && item[0].dateTime.getDate()}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-3">
            {docSlots[slotIndex]?.map((slot, i) => (
              <button key={i} onClick={() => setSlotTime(slot.time)}
                className={`px-3 py-2 rounded-md border ${slotTime === slot.time ? "bg-primary text-white" : "bg-gray-100"}`}>
                {slot.time}
              </button>
            ))}
          </div>

          <button onClick={bookAppointment} className="bg-primary text-white text-sm px-6 py-3 rounded-lg mt-6">
            {t("Book an Appointment")}
          </button>
        </div>

        <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
      </div>
    )
  );
};

export default Appointment;
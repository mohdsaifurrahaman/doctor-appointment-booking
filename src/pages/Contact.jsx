import React from "react";
import { useTranslation } from "react-i18next";
import { assets } from "../assets/assets";

const Contact = () => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="px-6 lg:px-16 w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            {t("contact_us_title")}
          </h1>
          <p className="text-gray-600 mt-2">{t("contact_us_description")}</p>
        </div>

        {/* Content */}
        <div className="my-10 flex flex-col md:flex-row items-center gap-10 text-sm">
          {/* Image Section */}
          <img
            className="w-full md:w-1/2 lg:w-[480px] rounded-lg shadow-lg"
            src={assets.contact_image}
            alt={t("contact_us_title")}
          />

          {/* Information Section */}
          <div className="flex flex-col justify-center items-start gap-6 md:w-1/2 text-base leading-relaxed">
            <div>
              <p className="font-semibold text-lg text-gray-600">{t("our_office_title")}</p>
              <p className="text-gray-500">{t("our_office_address")}</p>
            </div>

            <div>
              <p className="text-gray-500">{t("contact_details")}</p>
            </div>

            <div>
              <p className="font-semibold text-lg text-gray-600">{t("careers_title")}</p>
              <p className="text-gray-500">{t("careers_description")}</p>
              <button className="mt-5 border border-black px-6 py-3 text-sm hover:bg-black hover:text-white transition-all duration-300">
                {t("explore_jobs_button")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

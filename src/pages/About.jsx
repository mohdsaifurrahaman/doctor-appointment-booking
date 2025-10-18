import React from "react";
import { useTranslation } from "react-i18next";
import { assets } from "../assets/assets";

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="px-6 lg:px-16">
      <div className="text-center text-2xl pt-10">
        <p>
          {t("about_us_title")} <span className="text-gray-700 font-medium">Care Connect</span>
        </p>
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-12 items-center">
        <img
          className="w-full md:w-[360px] rounded-lg shadow-lg"
          src={assets.about_image}
          alt={t("about_us_title")}
        />
        <div className="flex flex-col justify-center gap-6 md:w-3/4 text-base leading-relaxed text-gray-600">
          <p>
            {t("about_us_description")}
          </p>
          <p>
            {t("vision_description")}
          </p>
          <b className="text-gray-800 text-lg">{t("vision_title")}</b>
        </div>
      </div>

      <div className="text-xl my-4">
        <p>
          {t("why_choose_us")}
        </p>
      </div>

      <div className="flex flex-col md:flex-row mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>{t("efficiency_title")}:</b>
          <p>{t("efficiency_description")}</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>{t("convenience_title")}:</b>
          <p>{t("convenience_description")}</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer">
          <b>{t("personalization_title")}:</b>
          <p>{t("personalization_description")}</p>
        </div>
      </div>
    </div>
  );
};

export default About;

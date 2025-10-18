import React, { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const MyProfile = () => {
  const { t } = useTranslation();
  const { userData, setUserData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [image, setImage] = useState(false);

  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("phone", userData.phone);
      formData.append("address", JSON.stringify(userData.address));
      formData.append("dob", userData.dob);
      image && formData.append("image", image);

      const { data } = await axios.post(
        backendUrl + "/api/user/update-profile",
        formData,
        { headers: { token } }
      );

      if (data.success) {
        toast.success(data.message);
        await loadUserProfileData();
        setIsEdit(false);
        setImage(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    userData && (
      <div className="p-6">
        {isEdit ? (
          <label htmlFor="image">
            <div className="inline-block relative cursor-pointer">
              <img
                className="w-36 rounded opacity-75"
                src={image ? URL.createObjectURL(image) : userData.image}
                alt=""
              />
              <img
                className="w-10 absolute bottom-12 right-12 "
                src={image ? "" : assets.upload_icon}
                alt=""
              />
            </div>
            <input
              onChange={(e) => setImage(e.target.files[0])}
              type="file"
              id="image"
              hidden
            />
          </label>
        ) : (
          <img
            src={userData.image}
            alt="Profile"
            className="w-32 h-32 rounded-full mb-4"
          />
        )}

        <div>
          {isEdit ? (
            <input
              className="border border-gray-300 rounded p-2 w-full"
              type="text"
              value={userData.name}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          ) : (
            <p className="text-xl font-semibold">{userData.name}</p>
          )}
        </div>

        <hr className="my-4" />

        <div>
          <p className="text-lg font-semibold">{t("contact_info")}</p>
          <div className="mt-2">
            <p>{t("email")}:</p>
            <p>{userData.email}</p>
            <p>{t("phone")}:</p>
            {isEdit ? (
              <input
                className="border border-gray-300 rounded p-2 w-full"
                type="text"
                value={userData.phone}
                onChange={(e) =>
                  setUserData((prev) => ({ ...prev, phone: e.target.value }))
                }
              />
            ) : (
              <p>{userData.phone}</p>
            )}
            <p>{t("address")}:</p>
            {isEdit ? (
              <>
                <input
                  className="border border-gray-300 rounded p-2 w-full mb-2"
                  type="text"
                  value={userData.address.line1}
                  onChange={(e) =>
                    setUserData((prev) => ({
                      ...prev,
                      address: { ...prev.address, line1: e.target.value },
                    }))
                  }
                />
                <input
                  className="border border-gray-300 rounded p-2 w-full"
                  type="text"
                  value={userData.address.line2}
                  onChange={(e) =>
                    setUserData((prev) => ({
                      ...prev,
                      address: { ...prev.address, line2: e.target.value },
                    }))
                  }
                />
              </>
            ) : (
              <p>
                {userData.address.line1}
                <br />
                {userData.address.line2}
              </p>
            )}
          </div>
        </div>

        <hr className="my-4" />

        <div>
          <p className="text-lg font-semibold">{t("basic_info")}</p>
          <div className="mt-2">
            <p>{t("gender")}:</p>
            {isEdit ? (
              <select
                className="border border-gray-300 rounded p-2 w-full"
                value={userData.gender}
                onChange={(e) =>
                  setUserData((prev) => ({ ...prev, gender: e.target.value }))
                }
              >
                <option value="Male">{t("male")}</option>
                <option value="Female">{t("female")}</option>
              </select>
            ) : (
              <p>{userData.gender}</p>
            )}
            <p>{t("birthday")}:</p>
            {isEdit ? (
              <input
                className="border border-gray-300 rounded p-2 w-full"
                type="date"
                value={userData.dob}
                onChange={(e) =>
                  setUserData((prev) => ({ ...prev, dob: e.target.value }))
                }
              />
            ) : (
              <p>{userData.dob}</p>
            )}
          </div>
        </div>

        <div className="mt-6">
          {isEdit ? (
            <button
              className="bg-green-500 text-white px-4 py-2 rounded"
              onClick={() => updateUserProfileData(false)}
            >
              {t("save_info")}
            </button>
          ) : (
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={() => setIsEdit(true)}
            >
              {t("edit")}
            </button>
          )}
        </div>
      </div>
    )
  );
};

export default MyProfile;

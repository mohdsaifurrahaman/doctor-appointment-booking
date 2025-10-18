import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // Import i18n

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();
  const { t } = useTranslation(); // Initialize translation hook

  const [state, setState] = useState("Sign Up");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", {
          name,
          password,
          email,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/user/login", {
          password,
          email,
        });
        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token]);

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center bg-gray-50">
      <div className="flex flex-col gap-4 m-auto items-start p-8 min-w-[340px] sm:min-w-[400px] border rounded-xl text-zinc-600 text-sm shadow-lg bg-white">
        <p className="text-2xl font-semibold text-gray-800">
          {t(state === "Sign Up" ? "create_account" : "login")}
        </p>
        <p className="text-gray-600">
          {t(state === "Sign Up" ? "sign_up_to_book" : "login_to_book")}
        </p>

        {state === "Sign Up" && (
          <div className="w-full">
            <p className="font-medium">{t("full_name")}</p>
            <input
              className="border border-zinc-300 rounded w-full p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-primary"
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
        )}

        <div className="w-full">
          <p className="font-medium">{t("email")}</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-primary"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        <div className="w-full">
          <p className="font-medium">{t("password")}</p>
          <input
            className="border border-zinc-300 rounded w-full p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-primary"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        <button type="submit" className="bg-primary text-white w-full py-2 rounded-md text-base mt-4">
          {t(state === "Sign Up" ? "create_account" : "login")}
        </button>

        {state === "Sign Up" ? (
          <p>
            {t("already_have_account")}{" "}
            <span
              onClick={() => setState("Login")}
              className="text-primary underline cursor-pointer mt-2"
            >
              {t("login_here")}
            </span>
          </p>
        ) : (
          <p>
            {t("new_account")}{" "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-primary underline cursor-pointer mt-2"
            >
              {t("click_here")}
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, User, Mail, Lock, CheckCircle, AlertCircle, Phone, BadgeCheck, } from "lucide-react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [rfc, setRfc] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState("");
  const navigate = useNavigate();

  const nameRegex = /^[A-Za-zÀ-ÿ]+(\s[A-Za-zÀ-ÿ]+)+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.(com|org|net|edu|gob|mx)$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  const phoneRegex = /^(\+52)?[0-9]{10}$/; // Solo números, acepta +52 opcional
  const rfcRegex = /^([A-ZÑ&]{3,4})\d{6}[A-Z0-9]{3}$/i; // RFC válido mexicano (personas o empresas)

  const validateForm = () => {
    if (!nameRegex.test(name)) return "Escribe tu nombre completo real";
    if (!emailRegex.test(email)) return "Correo inválido o poco realista";
    if (!passwordRegex.test(password))
      return "Contraseña insegura (mín. 8 caracteres, 1 mayúscula, 1 número)";
    if (!phoneRegex.test(phone))
      return "Teléfono inválido, deben ser 10 dígitos";
    if (!rfcRegex.test(rfc)) return "RFC inválido o mal formado";
    return null;
  };

  const getFieldValidation = (field, value) => {
    if (!value) return null;
    switch (field) {
      case "name":
        return nameRegex.test(value);
      case "email":
        return emailRegex.test(value);
      case "password":
        return passwordRegex.test(value);
      case "phone":
        return phoneRegex.test(value);
      case "rfc":
        return rfcRegex.test(value);
      default:
        return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) return setError(validationError);

    setIsLoading(true);
    setError("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/register`,
        {
          name,
          email,
          password,
          phone,
          rfc,
        }
      );

      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError("Error al registrar. El correo ya puede estar en uso.");
    } finally {
      setIsLoading(false);
    }
  };

  // Función para navegar al login
  const handleGoToLogin = (e) => {
    e.preventDefault();
    navigate("/dashboard"); // Cambia '/login' por la ruta exacta de tu componente de login
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-100">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-cyan-400/20 to-blue-400/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-green-400/10 to-emerald-400/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative flex items-center justify-center min-h-screen px-4 py-8">
        <div className="flex flex-col md:flex-row bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl overflow-hidden max-w-4xl w-full border border-white/20 animate-fadeIn">
          {/* Lado izquierdo: branding */}
          <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 items-center justify-center p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            <div className="relative z-10 text-center">
              <div className="mb-6 animate-bounce">
                <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto backdrop-blur-sm border border-white/30">
                  <User className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-white text-4xl font-bold mb-4 animate-slideInLeft">
                Crea tu cuenta
              </h1>
              <p
                className="text-white/80 text-lg animate-slideInLeft"
                style={{ animationDelay: "0.2s" }}
              >
                Únete a nuestra comunidad
              </p>
            </div>

            {/* Elementos decorativos */}
            <div className="absolute top-10 right-10 w-4 h-4 bg-white/30 rounded-full animate-ping"></div>
            <div className="absolute bottom-10 left-10 w-6 h-6 bg-white/20 rounded-full animate-pulse"></div>
            <div
              className="absolute top-1/2 right-5 w-2 h-2 bg-white/40 rounded-full animate-bounce"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>

          {/* Lado derecho: formulario */}
          <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
            {/* Header del formulario */}
            <div className="text-center mb-8 animate-slideInRight">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Registrarse
              </h2>
              <p className="text-gray-600">Completa tus datos para comenzar</p>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 animate-shake">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <span className="text-red-700 text-sm">{error}</span>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-6 animate-slideInRight"
              style={{ animationDelay: "0.3s" }}
            >
              {/* Campo nombre */}
              <div className="relative group">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-200">
                  <User
                    className={`w-5 h-5 ${
                      focusedField === "name"
                        ? "text-emerald-500"
                        : "text-gray-400"
                    }`}
                  />
                </div>
                <input
                  type="text"
                  placeholder="Nombre completo"
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-xl transition-all duration-300 focus:outline-none bg-white/50 backdrop-blur-sm placeholder-gray-500 ${
                    focusedField === "name"
                      ? "border-emerald-500 shadow-lg shadow-emerald-500/20"
                      : "border-gray-200 hover:border-gray-300"
                  } ${
                    getFieldValidation("name", name) === true
                      ? "border-green-400"
                      : ""
                  }`}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField("")}
                  required
                />
                {name && getFieldValidation("name", name) && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                )}
              </div>

              {/* Campo teléfono */}
              <div className="relative group">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-200">
                  <Phone
                    className={`w-5 h-5 ${
                      focusedField === "phone"
                        ? "text-emerald-500"
                        : "text-gray-400"
                    }`}
                  />
                </div>
                <input
                  type="tel"
                  placeholder="Teléfono (10 dígitos)"
                  maxLength={10}
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-xl transition-all duration-300 focus:outline-none bg-white/50 backdrop-blur-sm placeholder-gray-500 ${
                    focusedField === "phone"
                      ? "border-emerald-500 shadow-lg shadow-emerald-500/20"
                      : "border-gray-200 hover:border-gray-300"
                  } ${
                    getFieldValidation("phone", phone) === true
                      ? "border-green-400"
                      : ""
                  }`}
                  value={phone}
                  onChange={(e) => {
                    const onlyNums = e.target.value.replace(/\D/g, ""); // Remueve todo lo que no sea número
                    setPhone(onlyNums);
                  }}
                  onFocus={() => setFocusedField("phone")}
                  onBlur={() => setFocusedField("")}
                  required
                />
                {phone && getFieldValidation("phone", phone) && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                )}
              </div>

              {/* Campo RFC */}
              <div className="relative group">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-200">
                  <BadgeCheck
                    className={`w-5 h-5 ${
                      focusedField === "rfc"
                        ? "text-emerald-500"
                        : "text-gray-400"
                    }`}
                  />
                </div>
                <input
                  type="text"
                  placeholder="RFC (ej. XAXX010101AB9)"
                  maxLength={13}
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-xl transition-all duration-300 focus:outline-none bg-white/50 backdrop-blur-sm placeholder-gray-500 ${
                    focusedField === "rfc"
                      ? "border-emerald-500 shadow-lg shadow-emerald-500/20"
                      : "border-gray-200 hover:border-gray-300"
                  } ${
                    getFieldValidation("rfc", rfc) === true
                      ? "border-green-400"
                      : ""
                  }`}
                  value={rfc}
                  onChange={(e) => setRfc(e.target.value.toUpperCase())}
                  onFocus={() => setFocusedField("rfc")}
                  onBlur={() => setFocusedField("")}
                  required
                />
                {rfc && getFieldValidation("rfc", rfc) && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                )}
              </div>

              {/* Campo email */}
              <div className="relative group">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-200">
                  <Mail
                    className={`w-5 h-5 ${
                      focusedField === "email"
                        ? "text-emerald-500"
                        : "text-gray-400"
                    }`}
                  />
                </div>
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-xl transition-all duration-300 focus:outline-none bg-white/50 backdrop-blur-sm placeholder-gray-500 ${
                    focusedField === "email"
                      ? "border-emerald-500 shadow-lg shadow-emerald-500/20"
                      : "border-gray-200 hover:border-gray-300"
                  } ${
                    getFieldValidation("email", email) === true
                      ? "border-green-400"
                      : ""
                  }`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField("")}
                  required
                />
                {email && getFieldValidation("email", email) && (
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                )}
              </div>

              {/* Campo contraseña */}
              <div className="relative group">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 transition-colors duration-200">
                  <Lock
                    className={`w-5 h-5 ${
                      focusedField === "password"
                        ? "text-emerald-500"
                        : "text-gray-400"
                    }`}
                  />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Contraseña"
                  className={`w-full pl-12 pr-12 py-4 border-2 rounded-xl transition-all duration-300 focus:outline-none bg-white/50 backdrop-blur-sm placeholder-gray-500 ${
                    focusedField === "password"
                      ? "border-emerald-500 shadow-lg shadow-emerald-500/20"
                      : "border-gray-200 hover:border-gray-300"
                  } ${
                    getFieldValidation("password", password) === true
                      ? "border-green-400"
                      : ""
                  }`}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField("")}
                  required
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-emerald-500 transition-colors duration-200"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Indicador de fortaleza de contraseña */}
              {password && (
                <div className="space-y-2 animate-fadeIn">
                  <div className="flex gap-1">
                    <div
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        password.length >= 8 ? "bg-green-400" : "bg-gray-200"
                      }`}
                    ></div>
                    <div
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        /[A-Z]/.test(password) ? "bg-green-400" : "bg-gray-200"
                      }`}
                    ></div>
                    <div
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        /\d/.test(password) ? "bg-green-400" : "bg-gray-200"
                      }`}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600">
                    Mínimo 8 caracteres, 1 mayúscula y 1 número
                  </p>
                </div>
              )}

              {/* Botón de registro */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-emerald-600 to-green-600 text-white py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:from-emerald-700 hover:to-green-700 hover:shadow-lg hover:shadow-emerald-500/25 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Registrando...
                  </div>
                ) : (
                  "Registrarse"
                )}
              </button>
            </form>

            {/* Footer - AQUÍ ESTÁ EL CAMBIO PRINCIPAL */}
            <div
              className="text-center mt-6 animate-slideInRight"
              style={{ animationDelay: "0.5s" }}
            >
              <p className="text-gray-600 text-sm">
                ¿Ya tienes cuenta?{" "}
                <button
                  onClick={handleGoToLogin}
                  className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors duration-200 underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-opacity-50 rounded px-1"
                >
                  Inicia sesión
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-5px);
          }
          75% {
            transform: translateX(5px);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}

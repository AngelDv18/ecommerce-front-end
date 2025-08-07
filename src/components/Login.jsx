import { Link, useNavigate } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { 
  Eye, EyeOff, Mail, Lock, CheckCircle, AlertCircle, LogIn, 
  Loader2, Shield, Zap, ArrowRight, Star 
} from 'lucide-react';

axios.defaults.withCredentials = true; //hola que tal bb

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [stepOneDone, setStepOneDone] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [backgroundVideo, setBackgroundVideo] = useState(null);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const googleLoginRef = useRef(null);

  const validateForm = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!emailRegex.test(email)) return 'Formato de correo inválido';
    if (!passwordRegex.test(password)) return 'Contraseña debe tener 8+ caracteres, mayúscula y número';
    return null;
  };

  const getFieldValidation = (field, value) => {
    if (!value) return null;
    switch (field) {
      case 'email':
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      case 'password':
        return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(value);
      default:
        return null;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const validationError = validateForm();
    if (validationError) return setError(validationError);

    setIsLoading(true);

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, { email, password });
      setStepOneDone(true);
    } catch (err) {
      setError('Credenciales incorrectas o servidor no disponible');
    } finally {
      setIsLoading(false);
    }
  };

  const triggerGoogleLogin = () => {
    const googleButton = googleLoginRef.current?.querySelector('div[role="button"]');
    if (googleButton) googleButton.click();
  };

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const { credential } = credentialResponse;
      await axios.post(`${import.meta.env.VITE_API_URL}/auth/google`, { token: credential, email });

      navigate(email === 'angeldavidg879@gmail.com' ? '/admin' : '/profile');
    } catch (err) {
      console.error('Error con Google Login:', err.response?.data || err.message);
      setError('Error con Google Login. Verifica que usaste el mismo correo.');
      setStepOneDone(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    
    // Verifica si ya está logueado desde la cookie
    axios.get(`${import.meta.env.VITE_API_URL}/auth/check`)
      .then((res) => {
        if (res.data?.authenticated) {
          navigate(res.data.role === 'admin' ? '/admin' : '/profile');
        }
      })
      .catch(() => {}); 

    // Obtener video dinámico de los productos
    const fetchBackgroundVideo = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
        const products = res.data;
        
        const productWithDynamicVideo = products.find(product => product.video_dinamico);
        if (productWithDynamicVideo) {
          setBackgroundVideo(productWithDynamicVideo.video_dinamico);
        }
      } catch (err) {
        console.error('Error al obtener video dinámico:', err);
      }
    };

    fetchBackgroundVideo();
  }, [navigate]);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Video de fondo con overlay mejorado */}
      {backgroundVideo && (
        <>
          <video 
            autoPlay 
            muted 
            loop 
            className="absolute inset-0 w-full h-full object-cover z-0 background-video"
          >
            <source src={backgroundVideo} type="video/mp4" />
            Tu navegador no soporta videos.
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-black/40 to-black/60 z-5"></div>
        </>
      )}

      {/* Elementos decorativos flotantes */}
      <div className="absolute inset-0 overflow-hidden z-10">
        {/* Burbujas flotantes */}
        <div className="floating-orb orb-1"></div>
        <div className="floating-orb orb-2"></div>
        <div className="floating-orb orb-3"></div>
        <div className="floating-orb orb-4"></div>
        <div className="floating-orb orb-5"></div>
        
        {/* Partículas brillantes */}
        <div className="sparkle sparkle-1"></div>
        <div className="sparkle sparkle-2"></div>
        <div className="sparkle sparkle-3"></div>
        <div className="sparkle sparkle-4"></div>
        <div className="sparkle sparkle-5"></div>
      </div>

      <div className={`relative z-20 flex items-center justify-center min-h-screen px-4 py-8 transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <div className="flex flex-col lg:flex-row bg-white/10 backdrop-blur-2xl shadow-2xl rounded-3xl overflow-hidden max-w-5xl w-full border border-white/20 glass-morphism">
          
          {/* Panel izquierdo - Branding mejorado */}
          <div className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-indigo-600/90 via-purple-700/90 to-pink-600/90 items-center justify-center p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5"></div>
            
            {/* Efectos de fondo */}
            <div className="absolute inset-0">
              <div className="absolute top-10 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute bottom-20 right-10 w-24 h-24 bg-white/10 rounded-full blur-xl animate-bounce"></div>
              <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-lg animate-ping"></div>
            </div>

            <div className="relative z-10 text-center max-w-sm">
              {/* Logo animado */}
              <div className="mb-8 animate-float">
                <div className="w-24 h-24 bg-gradient-to-br from-white/20 to-white/10 rounded-2xl flex items-center justify-center mx-auto backdrop-blur-sm border border-white/30 shadow-2xl">
                  <Shield className="w-12 h-12 text-white drop-shadow-lg" />
                </div>
              </div>

              <div className="space-y-6">
                <h1 className="text-white text-5xl font-bold mb-4 animate-slide-up leading-tight">
                  Bienvenido de vuelta
                </h1>
                <p className="text-white/90 text-lg animate-slide-up-delay leading-relaxed">
                  Accede a tu cuenta y explora nuestro electronics shop premium
                </p>

                {/* Features */}
                <div className="space-y-4 pt-6">
                  <div className="flex items-center space-x-3 text-white/80 animate-slide-up-delay-2">
                    <Zap className="w-5 h-5" />
                    <span className="text-sm">Acceso instantáneo</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/80 animate-slide-up-delay-3">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm">Máxima seguridad</span>
                  </div>
                  <div className="flex items-center space-x-3 text-white/80 animate-slide-up-delay-4">
                    <Star className="w-5 h-5" />
                    <span className="text-sm">Experiencia premium</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Panel derecho - Formulario mejorado */}
          <div className="w-full lg:w-3/5 p-8 lg:p-12 flex flex-col justify-center">
            {!stepOneDone ? (
              <div className="max-w-md mx-auto w-full">
                {/* Header del formulario */}
                <div className="text-center mb-10 animate-fade-in">
                  <div className="lg:hidden mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                      <LogIn className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">Iniciar Sesión</h2>
                  <p className="text-white/70 text-lg">Ingresa tus credenciales para continuar</p>
                </div>

                {/* Error message mejorado */}
                {error && (
                  <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-3 animate-shake backdrop-blur-sm">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                    <span className="text-red-200 text-sm font-medium">{error}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up">
                  {/* Campo email mejorado */}
                  <div className="relative group">
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Correo electrónico
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300">
                        <Mail className={`w-5 h-5 ${focusedField === 'email' ? 'text-indigo-400' : 'text-white/50'}`} />
                      </div>
                      <input
                        type="email"
                        placeholder="tu@email.com"
                        className={`w-full pl-12 pr-12 py-4 border-2 rounded-2xl transition-all duration-300 focus:outline-none bg-white/10 backdrop-blur-sm placeholder-white/50 text-white ${
                          focusedField === 'email' 
                            ? 'border-indigo-400 shadow-lg shadow-indigo-500/30 bg-white/15' 
                            : 'border-white/20 hover:border-white/40'
                        } ${getFieldValidation('email', email) === true ? 'border-green-400' : ''}`}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField('')}
                        required
                      />
                      {email && getFieldValidation('email', email) && (
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                          <CheckCircle className="w-5 h-5 text-green-400 animate-bounce-once" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Campo contraseña mejorado */}
                  <div className="relative group">
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Contraseña
                    </label>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors duration-300">
                        <Lock className={`w-5 h-5 ${focusedField === 'password' ? 'text-indigo-400' : 'text-white/50'}`} />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Tu contraseña segura"
                        className={`w-full pl-12 pr-12 py-4 border-2 rounded-2xl transition-all duration-300 focus:outline-none bg-white/10 backdrop-blur-sm placeholder-white/50 text-white ${
                          focusedField === 'password' 
                            ? 'border-indigo-400 shadow-lg shadow-indigo-500/30 bg-white/15' 
                            : 'border-white/20 hover:border-white/40'
                        } ${getFieldValidation('password', password) === true ? 'border-green-400' : ''}`}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={() => setFocusedField('password')}
                        onBlur={() => setFocusedField('')}
                        required
                      />
                      <button
                        type="button"
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-white/50 hover:text-indigo-400 transition-colors duration-300"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Botón de login premium */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-500 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 hover:shadow-xl hover:shadow-purple-500/40 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98] group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                    <div className="relative flex items-center justify-center gap-3">
                      {isLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Verificando credenciales...
                        </>
                      ) : (
                        <>
                          Verificar credenciales
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                        </>
                      )}
                    </div>
                  </button>
                </form>

                {/* Footer mejorado */}
                <div className="text-center mt-8 animate-fade-in-delay">
                  <p className="text-white/70 text-sm">
                    ¿No tienes cuenta?{' '}
                    <Link 
                      to="/register"
                      className="text-indigo-400 hover:text-indigo-300 font-semibold transition-all duration-300 underline hover:no-underline focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50 rounded px-1 hover:bg-white/10"
                    >
                      Crear cuenta nueva
                    </Link>
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-8 animate-fade-in max-w-md mx-auto">
                {/* Success indicator mejorado */}
                <div className="flex flex-col items-center space-y-6">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center animate-bounce shadow-xl shadow-green-500/30">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full animate-ping"></div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-green-400 font-bold text-2xl">¡Excelente!</h3>
                    <p className="text-white/90 text-lg font-medium">Paso 1 completado exitosamente</p>
                    <p className="text-white/70">Ahora verifica tu identidad con Google</p>
                  </div>
                </div>

                {/* Google login button mejorado */}
                <button
                  onClick={triggerGoogleLogin}
                  className="w-full py-4 px-6 bg-white/15 hover:bg-white/25 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl flex items-center justify-center space-x-3 border border-white/30 backdrop-blur-sm group relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <div className="relative flex items-center space-x-3">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    <span>Continuar con Google</span>
                  </div>
                </button>

                {/* Hidden Google component */}
                <div ref={googleLoginRef} className="opacity-0 absolute pointer-events-none -z-10">
                  <GoogleLogin
                    onSuccess={handleGoogleLogin}
                    onError={() => {
                      setError('Error en Google Login');
                      setStepOneDone(false);
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .background-video {
          filter: brightness(0.6) contrast(1.2) saturate(1.1);
        }

        .glass-morphism {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
          backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }

        .floating-orb {
          position: absolute;
          border-radius: 50%;
          background: linear-gradient(45deg, rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.3));
          filter: blur(1px);
          animation: float 6s ease-in-out infinite;
        }

        .orb-1 { width: 120px; height: 120px; top: 10%; left: 10%; animation-delay: 0s; }
        .orb-2 { width: 80px; height: 80px; top: 70%; right: 15%; animation-delay: -2s; }
        .orb-3 { width: 60px; height: 60px; bottom: 20%; left: 20%; animation-delay: -4s; }
        .orb-4 { width: 100px; height: 100px; top: 40%; right: 30%; animation-delay: -1s; }
        .orb-5 { width: 40px; height: 40px; top: 20%; right: 50%; animation-delay: -3s; }

        .sparkle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: white;
          border-radius: 50%;
          animation: sparkle 3s linear infinite;
        }

        .sparkle-1 { top: 15%; left: 25%; animation-delay: 0s; }
        .sparkle-2 { top: 60%; right: 20%; animation-delay: -1s; }
        .sparkle-3 { bottom: 30%; left: 40%; animation-delay: -2s; }
        .sparkle-4 { top: 80%; right: 60%; animation-delay: -0.5s; }
        .sparkle-5 { top: 35%; left: 70%; animation-delay: -1.5s; }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
          33% { transform: translateY(-20px) rotate(120deg); opacity: 0.9; }
          66% { transform: translateY(10px) rotate(240deg); opacity: 0.8; }
        }

        @keyframes sparkle {
          0%, 100% { opacity: 0; transform: scale(0); }
          50% { opacity: 1; transform: scale(1); }
        }

        @keyframes animate-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }

        @keyframes bounce-once {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }

        .animate-float {
          animation: animate-float 3s ease-in-out infinite;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }

        .animate-slide-up-delay {
          animation: slide-up 0.8s ease-out 0.2s both;
        }

        .animate-slide-up-delay-2 {
          animation: slide-up 0.8s ease-out 0.4s both;
        }

        .animate-slide-up-delay-3 {
          animation: slide-up 0.8s ease-out 0.6s both;
        }

        .animate-slide-up-delay-4 {
          animation: slide-up 0.8s ease-out 0.8s both;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 1s ease-out 0.3s both;
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        .animate-bounce-once {
          animation: bounce-once 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
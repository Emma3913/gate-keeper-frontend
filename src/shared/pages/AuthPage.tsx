import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/app/hooks/use-toast";
import { Label } from "../components/ui/label";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import GateKeeperLogo from "../../shared/assets/img/gate-keeper-logo.png";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = () => {
    // 👇 simulamos login
    localStorage.setItem("auth", "true");

    // redirigimos al dashboard
    navigate("/", { replace: true });
  };

  // const handleSubmit = async (e: React.FormEvent) => {
  // console.log("Login");
  // e.preventDefault();
  // setLoading(true);

  // try {
  //   if (isLogin) {
  //     const { error } = await supabase.auth.signInWithPassword({
  //       email,
  //       password,
  //     });
  //     if (error) throw error;
  //     navigate("/");
  //   } else {
  //     const { error } = await supabase.auth.signUp({
  //       email,
  //       password,
  //       options: { emailRedirectTo: window.location.origin },
  //     });
  //     if (error) throw error;
  //     toast({
  //       title: "¡Cuenta creada!",
  //       description: "Has sido registrado exitosamente.",
  //     });
  //     navigate("/");
  //   }
  // } catch (error: any) {
  //   toast({
  //     title: "Error",
  //     description: error.message,
  //     variant: "destructive",
  //   });
  // } finally {
  //   setLoading(false);
  // }
  // };

  return (
    <div className="min-h-screen w-full flex bg-background relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[100px]" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.05),transparent_50%)]" />
      </div>

      {/* Left panel - branding */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md space-y-6 px-12"
        >
          <div className=" flex flex-row w-max justify-center items-center gap-2">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <img src={GateKeeperLogo} alt="gate-keeper-logo" />
            </div>
            <h1 className="text-6xl font-black text-foreground leading-tight">
              GateKeeper
            </h1>
          </div>
          {/* <h1 className="text-4xl font-bold text-foreground leading-tight">
            Control de Acceso
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              {" "}
              Inteligente
            </span>
          </h1> */}
          <p className="text-muted-foreground text-lg leading-relaxed">
            Gestiona roles y permisos de tu plataforma de forma dinámica, segura
            y eficiente.
          </p>
          <div className="flex gap-8 pt-4">
            {[
              { label: "Roles", value: "∞" },
              { label: "Permisos", value: "100%" },
              { label: "Seguridad", value: "A+" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-full max-w-md"
        >
          <div className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl shadow-primary/5">
            {/* Mobile logo */}
            <div className="lg:hidden flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <h1 className="font-bold text-lg text-foreground">RBAC</h1>
            </div>

            {/* Toggle */}
            <div className="flex gap-1 p-1 bg-secondary/50 rounded-xl mb-8">
              {["Iniciar Sesión", "Registrarse"].map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setIsLogin(i === 0)}
                  className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    (i === 0 ? isLogin : !isLogin)
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={isLogin ? "login" : "register"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-2xl font-bold text-foreground mb-1">
                  {isLogin ? "Bienvenido de vuelta" : "Crear cuenta"}
                </h2>
                <p className="text-muted-foreground mb-6 text-sm">
                  {isLogin
                    ? "Ingresa tus credenciales para continuar"
                    : "Completa los datos para registrarte"}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground text-sm">
                      Correo electrónico
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="tu@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 bg-secondary/30 border-border/50 focus:border-primary/50 h-11"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="password"
                      className="text-foreground text-sm"
                    >
                      Contraseña
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 pr-10 bg-secondary/30 border-border/50 focus:border-primary/50 h-11"
                        required
                        minLength={6}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full h-11 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-medium gap-2 text-white"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                    ) : (
                      <>{isLogin ? "Iniciar Sesión" : "Crear Cuenta"}</>
                    )}
                  </Button>
                </form>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AuthPage;

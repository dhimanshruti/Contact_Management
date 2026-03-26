import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ToastContext from "./ToastContext";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const { toast } = useContext(ToastContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);

  useEffect(() => {
  checkUserLoggedIn();
}, [location.pathname]); // ✅ FIX (important)

  // ✅ CHECK USER LOGIN
const checkUserLoggedIn = async () => {
  try {
    const token = localStorage.getItem("token");

    // ❌ if no token → go login
   if (!token) {
  // ✅ allow access to login & register
  if (
    location.pathname === "/login" ||
    location.pathname === "/register"
  ) {
    return;
  }

  navigate("/login", { replace: true });
  return;
}
    const res = await fetch(`http://localhost:5000/api/auth/me`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await res.json();

    if (!result.error) {
      // ✅ set user properly
      setUser(result.user || result);

      // ✅ IMPORTANT FIX (redirect correctly)
      if (
        location.pathname === "/login" ||
        location.pathname === "/register"
      ) {
        navigate("/mycontacts", { replace: true }); // 🔥 FIXED
      }
    } else {
      // ❌ token invalid/expired
      localStorage.removeItem("token");
      navigate("/login", { replace: true });
    }
  } catch (err) {
    console.log(err);
    navigate("/login", { replace: true });
  }
};

  // ✅ LOGIN USER
 const loginUser = async (userData) => {
  try {
    const res = await fetch(`http://localhost:5000/api/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const result = await res.json();

    if (!result.error) {
      // ✅ Save token
      localStorage.setItem("token", result.token);

      // ✅ IMPORTANT: set user immediately
      setUser(result.user);

      toast.success(`Logged in ${result.user.name}`);

      // ✅ FORCE redirect to contacts page
      navigate("/mycontacts", { replace: true });

      // ✅ OPTIONAL (best fix): reload auth check
      // checkUserLoggedIn();  <-- if you want extra safety
    } else {
      toast.error(result.error);
    }
  } catch (err) {
    console.log(err);
  }
};

  // ✅ REGISTER USER
  const registerUser = async (userData) => {
    try {
      const res = await fetch(`http://localhost:5000/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const result = await res.json();

      if (!result.error) {
        toast.success("User registered successfully! Please login.");
        navigate("/login", { replace: true });
      } else {
        toast.error(result.error);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AuthContext.Provider value={{ loginUser, registerUser, user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
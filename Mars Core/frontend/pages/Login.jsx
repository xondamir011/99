import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Login({ setUser, lang, setLang }) {
  const navigate = useNavigate();

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  const texts = {
   ozbek: "MARS CORE ga xush kelibsiz",
   rus: "Добро пожаловать в MARS CORE",
   en: "Welcome to MARS CORE"
};

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:8000/login", {
        login,
        password,
      });
      setUser(res.data);

      localStorage.setItem("user", JSON.stringify(res.data)
    );
       navigate("/dashboard");
    } catch {
      alert("Login yoki parol xato");
    }
  };

  return (
    <div className="min-h-screen bg-cover bg-center"
      style={{
        backgroundImage:"url('https://citylabs.net/wp-content/uploads/2023/07/mars-battery.jpg')",}}>
          <Navbar lang={lang} setLang={setLang} handleLogout={handleLogin}/>

      <div className="flex justify-center items-center h-[80vh]">
        <div className="bg-white/90 backdrop-blur p-8 rounded-2xl shadow-xl w-90">
         <h2 className="text-2xl font-bold mb-6 text-center text-orange-600">{texts[lang]}</h2>

          <input
            placeholder="Login"
            className="border p-2 w-full input input-primary mb-3 rounded"
            onChange={(e) => setLogin(e.target.value)}/>

          <input
            type="password"
            placeholder="Parol"
            className="border p-2 w-full mb-4 input input-primary rounded"
            onChange={(e) => setPassword(e.target.value)}/>

          <button onClick={handleLogin}
            className="bg-orange-600 hover:bg-orange-500 cursor-pointer text-white w-full p-2 rounded">
            Kirish
          </button>
        </div>
      </div>
    </div>
  );
}
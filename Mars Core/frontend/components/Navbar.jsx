import React, { useState } from "react";
import { LogOut } from "lucide-react";

const Navbar = ({ lang, setLang, user, handleLogout }) => {
  const [langOpen, setLangOpen] = useState(false);

  const langData = {
    ozbek: {
      label: "Uz",
      flag: "https://flagcdn.com/w20/uz.png",
    },
    rus: {
      label: "Рус",
      flag: "https://flagcdn.com/w20/ru.png",
    },
    en: {
      label: "Eng",
      flag: "https://flagcdn.com/w20/us.png",
    },
  };

  return (
    <div className="flex justify-between items-center p-4 bg-[#004466] text-white">

      {/* LOGO */}
      <a href="/" className="flex items-center">
        <img
          src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHAAAAAYCAYAAAAiR3l8AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAP1SURBVHgB7ZrdcdpAEIBXmTwncgWRKzCpwKICkwqCK8CpAOgAKgAqsF2B5AqMK5A6gEkB2exyR3xeVnAnREYP+mbWQvcr3Wp/dHIEHa1mk8ZDAPxJP1NblANEq6t8u+STCDpayyb9MiYVTfRanFzlv6edAluKtbyFOYvm9GdJEpMMrUVyef8zdLQUHJljNCV3OXEqclLu1tTj+BN0tJWePT4pdct9m06BLYQsLHZOyyNN406BLYRcJrnIqLSnD4ct/tzZH+tOge1lZQ44MgmNsUzKTEfvmWk0jxAxUzrfR9G/JyAIGi+lAwdg1w2sabxfSttH0a4OzzT2TIzLYz7C+ZAl7FwYz5FXNbLzDUluwcSuGPzvq7SyojmWbsUm/foK77FQsHsXHPLkGgXJAAKhPqOK8TKlbYrN8KqMnWDzLHhcZa4emvVqgoLHgw9KjCekyA0JWtlwmXsBxxiDn+Jie4NVaAp8wOaI/4MCmcKdy85TYLNsUNyPVWSPJNEW/xQZKk+euInXU2Mo/TJsjoFyTZdi4syzwMswAU84BqJHu5KkL+MimnjnE8dy6tsXfVGZYwWn4blGomxO4z84Yyd0KESbNckzhHFDIkMJx8Vrmm+Lxn3LGDWF3X6lNzy+vJ+Sxr8GHzCMsdNvHNAvE3Om5zx1aNyMSyHqNQtcQA1Q9xQ9W1codQkEQn0GJENHvPMPbSvtheQbSaLUTdD4Z66rmiS39QlUM6jo5wtbU+qcs8JitgponjcxF7P3ONp8rFSowdrKNOQNQHsP5Kf5O1S7M3ZVVcqbS1dZwY0sOJamK2iuMDhrPgWaEHGnVJX26OPyfWGrHpJkQVZ8zNWwW0M/2KW5MagQ9ZlTFyv9MwgAdRfsXvclkxjprmfYPN7rcfRrBFkFKzCnn7w4SUWzkuQHtV2DH6lWxlcN58EWeA+XZ+qecPJEl873zpaaQPjGhPbSz+uR+LjSk5+T2LXRYOwWMzhUYg7huzYpXIbY96bPYLrfLUGTC7j7lBwrn+Vuig/W4lJRnMDxjewdXt8D7aJcs7uA95T3Q+oewC1cDrbCGVyGvhKnDzY6aI34/l7AH04Ye1CToA+61l1w5rWV+48+oAnOtS/WgxSqFciLOgE/tJDB153vT+x7YA6HljO0cg6lb1IX/EWe4yLUR1Me/7vAE9RDbiIcs+7Cd1FIMRxLZSIxpvIn4aI5HqbQPHPvlkoGVOuFV4xZaFkV6ltPKdSE+i6V8Xhz+ewXedRf4LUtQd9M3ZegsMQWmIuyNzgfzspKcc5EYr5t4PufJAcTQ1wSO18uykPvi63wQOm0wKl7zTZTX4KJv5yJ7j8n+VJaYRc/C92M+AsoCc94s1I8ogAAAABJRU5ErkJggg=="
          alt="logo" className="h-10 cursor-pointer"/>
      </a>

      <div className="flex items-center gap-4">

        {/* USER */}
        {user && (
          <h1 className="text-lg font-bold">
            {user?.fullname || user?.name} |
          </h1>
        )}

        {/* LANGUAGE */}
        <div className="relative">
          <button onClick={() => setLangOpen(!langOpen)}
            className="flex items-center cursor-pointer gap-2 px-2 py-1 bg-white text-black rounded">
            <img src={langData[lang].flag}
              className="w-5 h-4"
              alt="flag"/>
            {langData[lang].label}
          </button>

          {langOpen && (
            <div className="absolute right-0 mt-2 bg-white text-black shadow rounded w-40">
              {Object.entries(langData).map(([key, val]) => (
                <div key={key}
                  onClick={() => {
                    setLang(key);
                    setLangOpen(false);
                  }}
                  className="p-2 hover:bg-gray-200 flex items-center gap-2 cursor-pointer">
                  <img src={val.flag} className="w-5 h-4" />
                  {val.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* LOGOUT */}
        {user && (
          <button
            onClick={handleLogout}
            className="hover:text-red-400 cursor-pointer">
            <LogOut />
          </button>
        )}

      </div>
    </div>
  );
};

export default Navbar;
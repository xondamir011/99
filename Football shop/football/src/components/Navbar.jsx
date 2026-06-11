import { Link } from "react-router-dom";

const Navbar = () => {
  return (
  <div className="navbar shadow-sm bg-[#01102d] text-white px-6 py-4 justify-between">
    <div className="flex justify-between gap-73 items-center">
      <h1 className="text-xl font-bold">Football</h1>
        <Link to="/matches" className="hover:text-blue-400">Matches</Link>
        <Link to="/ligue" className="hover:text-blue-400">Ligue</Link>
        <Link to="/players" className="hover:text-blue-400">Players</Link>
  </div>

  <div>
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" />
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content rounded-box z-1 mt-3 w-52 p-2 shadow bg-blue-950">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
     
  );
};

export default Navbar;
import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./content/UserContext";
import useScroll from "../hooks/useScroll";

export default function Navbar() {

    const { user, register } = useContext(UserContext);

    const logout = () => {
        register(null);
    };

    const [scrolled, scrollY] = useScroll();

return (
<>
<div className="navbar bg-base-200 shadow-md h-[70px]">

  <div className="flex-1">
    <a className="btn btn-ghost text-xl text-primary">Homepage</a>
  </div>

  <div className="flex-none">

    <ul className="menu menu-horizontal px-1 items-center">

      <li className="mx-2"><Link to="/">Homepage</Link></li>

      {!user && (
        <>
          <li className="mx-2"><Link to="/login">Login</Link></li>
          <li className="mx-2"><Link to="/register">Register</Link></li>
        </>
      )}

      {user && (
        <>
          <li className="mx-2"><Link to="/info">Info</Link></li>
          <li className="mx-2 text-secondary font-semibold"><p>{user.username}</p></li>
          <li className="mx-2">
            <button className="btn btn-sm btn-error" onClick={logout}>Logout</button>
          </li>
        </>
      )}

    </ul>

  </div>

</div>
</>
);

}
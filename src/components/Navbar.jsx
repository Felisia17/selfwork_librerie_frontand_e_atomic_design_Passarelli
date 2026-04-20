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
       <div className="navbar bg-base-100 shadow-sm md:bg-amber-300 bg-blue-600 h-[70px]">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">Homepage</a>
  </div>

  <div className="flex-none">
    <ul className="menu menu-horizontal px-1 items-center">
      <li className="mx-2 hover:text-orange-500"><Link to="/">Homepage</Link></li>

      {!user && (
        <>
          <li className="mx-2 hover:text-orange-500"><Link to="/login">Login</Link></li>
          <li className="mx-2 hover:text-orange-500"><Link to="/register">Register</Link></li>
        </>
      )}

      {user && (
        <>
          <li className="mx-2 hover:text-orange-500"><Link to="/info">Info</Link></li>
          <li className="mx-2"><p>{user.name}</p></li>
          <li className="mx-2"><button onClick={logout}>Logout</button></li>
        </>
      )}
    </ul>
  </div>
</div>
        {/* // <nav ref={scrolled} className={scrollY > 0 ? 'nav_js' : 'nav'} className="md:bg-amber-300 bg-blue-600 h-[70px]">
        //     <ul className="flex justify-center h-full items-center">
        //         <li className="mx-10 hover:text-orange-500">
        //             <Link to="/">Homepage</Link>
        //         </li>

        //         {(!user && (
        //             <>
        //                 <li className="mx-10  hover:text-orange-500">
        //                     <Link to="/login">Login</Link>
        //                 </li>
        //                 <li className="mx-10  hover:text-orange-500">
        //                     <Link to="/register">Register</Link>
        //                 </li>
        //             </>
        //         )) || (
        //             <>
        //                 <li className="mx-10  hover:text-orange-500">
        //                     <Link to="/info">Info</Link> 
        //                 </li>

        //                 <li>
        //                     <p>{user.name}</p>
        //                 </li>

        //                 <li>
        //                     <button onClick={logout}>
        //                         Logout
        //                     </button>
        //                 </li>
        //             </>
        //         )}
        //     </ul>
        // </nav> */}
    

   
        </>
    );
}
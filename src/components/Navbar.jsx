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
        <nav ref={scrolled} className={scrollY > 0 ? 'nav_js' : 'nav'}>
            <ul>
                <li>
                    <Link to="/">Homepage</Link>
                </li>

                {(!user && (
                    <>
                        <li>
                            <Link to="/login">Login</Link>
                        </li>
                        <li>
                            <Link to="/register">Register</Link>
                        </li>
                    </>
                )) || (
                    <>
                        <li>
                            <Link to="/info">Info</Link> 
                        </li>

                        <li>
                            <p>{user.name}</p>
                        </li>

                        <li>
                            <button onClick={logout}>
                                Logout
                            </button>
                        </li>
                    </>
                )}
            </ul>
        </nav>
    );
}
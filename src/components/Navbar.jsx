import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./content/UserContext";

export default function Navbar() {

    const { user, register } = useContext(UserContext);

    const logout = () => {
        register(null);
    };

    return (
        <nav className="nav">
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


import { createContext, useState } from "react";

export const UserContext = createContext();

export function UserContextProvider({ children }) {

    const [user, setUser] = useState(null);

    const registerUser = (newUser) => {
        setUser(newUser);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <UserContext.Provider
            value={{
                user,
                registerUser,
                logout
            }}
        >
            {children}
        </UserContext.Provider>
    );
}
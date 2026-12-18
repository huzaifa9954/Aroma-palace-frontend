import { useState, useContext, createContext } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContex = createContext();

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        localStorage.getItem("token")
    );

    const isLogined = !!token;

    // ================= GET ROLE =================

    const getUserRole = () => {
        if (!token) {
            return null;
        }

        try {
            const decoded = jwtDecode(token);
            return decoded.role;
        } catch (error) {
            console.log("Token Decode Error:", error);
            return null;
        }
    };

    const role = getUserRole();

    // ================= STORE TOKEN =================

    const storeTokenLSF = (tokenVal) => {
        setToken(tokenVal);
        localStorage.setItem("token", tokenVal);
    };

    // ================= LOGOUT =================

    const logOut = () => {
        setToken("");
        localStorage.removeItem("token");
    };

    return (
        <AuthContex.Provider
            value={{
                token,
                role,
                isLogined,
                storeTokenLSF,
                logOut,
            }}
        >
            {children}
        </AuthContex.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContex);
};


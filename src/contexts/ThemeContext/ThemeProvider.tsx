import { useState, type PropsWithChildren } from "react"; 
import ThemeContext from "./ThemeContext";

// eslint-disable-next-line
export interface ThemeProviderProps extends PropsWithChildren {}

const ThemeProvider = ({ children }: PropsWithChildren) => {
    const [theme, setTheme] = useState("red"); 

    const changeTheme = (newTheme: string) => {
        setTheme(newTheme);
    }

    return <ThemeContext.Provider value={{ theme, changeTheme }}>
        {children}
    </ThemeContext.Provider>
}

export default ThemeProvider;
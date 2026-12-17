import { ReactNode } from 'react'
import { ThemeContext } from './theme'
export function ThemeProvider({children}:{children:ReactNode}){return <ThemeContext.Provider value={{theme:'dark',toggleTheme:()=>{}}}>{children}</ThemeContext.Provider>}

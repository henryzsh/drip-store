import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'auth_user'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const savedUser = localStorage.getItem(STORAGE_KEY)

        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser))
            } catch {
                localStorage.removeItem(STORAGE_KEY)
            }
        }
    }, [])

    const login = (userData) => {
        setUser(userData)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(userData))
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem(STORAGE_KEY)
    }

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SESSION_EXPIRED, getSession, saveSession } from '@/services/session'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [session, setSession] = useState(getSession)

    const actions = useMemo(() => {
        // grava antes de atualizar a tela, porque a próxima chamada à API lê o token daqui
        const change = (next) => {
            saveSession(next)
            setSession(next)
        }

        return {
            login: ({ token, user }) => change({ token, user }),
            logout: () => change(null),
            updateUser: (user) => change({ ...getSession(), user }),
        }
    }, [])

    useEffect(() => {
        window.addEventListener(SESSION_EXPIRED, actions.logout)
        return () => window.removeEventListener(SESSION_EXPIRED, actions.logout)
    }, [actions])

    const user = session?.user ?? null

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, ...actions }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}

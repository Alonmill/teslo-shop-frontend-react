import { create } from 'zustand'
import type { User } from '../../types/user.interface';
import { loginAction } from '../actions/auth.response';
import { checkAuthAction } from '../actions/check-auth.response';
import { registerAction } from '../actions/auth-register.response';

type AuthStatus = "authenticated" | "not-authenticated" | "checking";

type AuthState = {
    user: User | null;
    token: string  | null;
    authStatus: AuthStatus;

    //getters
    isAdmin: () => boolean;

    //actions
    login: (email: string, password: string) => Promise<boolean>;
    register: (email: string, password: string, fullname: string) => Promise<boolean>;
    logOut: () => void;
    checkAuthStatus: () =>Promise<boolean> ;
};

export const useAuthStore = create<AuthState>()((set, get) => ({
    user: null,
    token: null,
    authStatus: "checking",

    isAdmin: () => {
        const roles = get().user?.roles || [];
        return roles.includes("admin");
    },

    //actions
    login: async(email: string, password: string) => {
        try {
            const data = await loginAction(email, password);
            localStorage.setItem("token", data.token);

            set({user: data.user, token: data.token, authStatus: "authenticated"});
            return true
        } catch (error) {
            localStorage.removeItem("token");
            set({user: null, token: null});
            return false;
        }
    },

    register: async(email: string, password: string, fullname: string) => {
        try {
            const data = await registerAction(email, password, fullname);
            localStorage.setItem("token", data.token)
            set({user: data.user, token: data.token, authStatus: 'authenticated'});
            return true;
        } catch (error) {
            localStorage.removeItem("token");
            set({user: null, token: null});
            return false;
        }
    },


    logOut: () => {
        localStorage.removeItem("token");
        set({user: null, token: null, authStatus: "not-authenticated"})
    },
    
    checkAuthStatus: async() => {
        try {
            const {user, token} = await checkAuthAction();

            set({user, token, authStatus: "authenticated"})
            return true;
        } catch (error) {
            set({user: null, token: null, authStatus: "not-authenticated"})
            return false;
        }
    }
}))

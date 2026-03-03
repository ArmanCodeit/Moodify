import { useContext } from "react";
import { login,register,getMe,logout } from "../services/auth.api";
import { AuthContext } from "../auth.context";
import { useEffect } from "react";


export const useAuth = () => {

    const context = useContext(AuthContext);
    const { user,setuser,loading,setloading } = context;

    async function handleRegister({ username,email,password }){
        setloading(true);
        const data = await register({ username,email,password });
        setuser(data.user);
        setloading(false);
    }

    async function handleLogin({ username,email,password }){
        setloading(true);
        const data = await login({ username,email,password });
        setuser(data.user);
        setloading(false);
    }


    async function handleGetMe(){
        setloading(true);
        const data = await getMe();
        setuser(data.user);
        setloading(false);
    }

    async function handleLogout(){
        setloading(true);
        const data = await logout();
        setuser(null);
        setloading(false);
    }

    // to keep user logged in even after page reload/refresh !!
    useEffect(()=>{
        handleGetMe();
    },[])

    return({
        user, loading, handleRegister, handleLogin, handleGetMe, handleLogout
    })
}
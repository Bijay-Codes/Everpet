import { useContext, useEffect } from "react"
import { AuthContext, type AuthContextType } from "../../context/auth-context"
import useHandleFetch from "../../hooks/useHandleFetch";
import fetchGraveyardPets from "../../API/fetch-graveyard-pets";


export default function Dashboard() {
    const user: AuthContextType | null = useContext(AuthContext);

    if (!user || !user.isLoggedIn) {
        throw new Error('Auth context data could not be accessed');
    };
    const { runFetch, response } = useHandleFetch(() => fetchGraveyardPets(0, 20, user.userInfo?.accessToken ?? ''));
    useEffect(() => {
        runFetch();
        console.log(response);
    }, [])
    return (
        <section className="px-6 py-4">
            <div className="text-page-fg bg-page-bg text-center text-3xl">
                <div >Welcome back : {user.userInfo?.username}</div>
                <span className="text-xl">Lets go on a ride</span>
            </div>
        </section >
    );
};
import { useNavigate, type NavigateFunction } from "react-router-dom";
import useAutoLogin from "../hooks/useAutologin";


function CTAButtons({ navTo }: { navTo: NavigateFunction }) {
    const hoverAnim = 'hover:translate-y-0.5 transition-all dur-300';
    return (
        <section className="flex flex-col gap-4">
            <div className="flex gap-4 m-auto">
                <button className={`bg-accent-bg text-accent-fg py-2 px-6 rounded hover:bg-accent-bg/90 active:scale-90 ${hoverAnim}`}
                    onClick={() => navTo('/login')}>
                    Login
                </button>
                <button className={`text-accent-bg border-2 outline-accent-bg px-6 py-2 rounded active:scale-90 ${hoverAnim}`}
                    onClick={() => navTo('/register')}>
                    Register
                </button>
            </div>
        </section>
    );
};


export function WelcomeScreen() {
    const { status } = useAutoLogin();
    const navTo = useNavigate();
    function isRequestSuccess() {
        return status === 'success';
    }

    return (
        <section className="flex flex-col gap-6 justify-center items-center max-w-150 m-auto h-full mt-auto">
            <h1 className="text-lg sm:text-5xl font-bold welcome-text py-2 px-4 rounded">Welcome to Everpet</h1>
            <h2 className="text-sm sm:text-xl font-bold">Adopt a pet. Care for it. Say goodbye when its time comes.</h2>
            <span className="text-center">{status === 'pending' ? "Waking up the server. If you have an account on this device, we will sign you in. New here? You can log in or register now."
                : status === 'rejected' ? "Please Login or Register we Could'nt Log you in" : 'Your pets await you, Press "Start now"'}
            </span>

            {isRequestSuccess() ? (
                <button
                    onClick={() => navTo('/dashboard')}
                    className="bg-primary-bg text-primary-fg text-xl font-extrabold animate-pulse duration-300 hover:translate-y-0.5 transition-all px-12 py-4 rounded">
                    Start now
                </button>
            ) : (
                <CTAButtons navTo={navTo} />
            )}
        </section>
    );
};
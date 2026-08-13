import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();

    const getRoleSubtitle = () => {
        if (location.pathname === "/control") {
            return "NED LEED";
        } else if (location.pathname === "/threads") {
            return "SPIDER-MAN";
        }
    };

    return (
        <header className="w-full max-w-5xl flex justify-between items-center border-b-2 border-white/60 pb-3 mb-6">
            <div>
                <h1 className="font-pixel text-white text-base sm:text-lg tracking-wider uppercase">
                    spidey-threads-tracker
                </h1>
                <p className="font-hud text-xs text-red-100 uppercase">
                    {getRoleSubtitle()}
                </p>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => navigate("/authorize")}
                    className="font-pixel text-[10px] bg-red-800 hover:bg-red-900 text-white px-3 py-1.5 rounded transition-colors uppercase"
                >
                    Switch Role
                </button>

                <span className="font-pixel text-[10px] bg-white text-red-600 px-3 py-1.5 rounded font-bold hidden sm:inline-block">
                    SYSTEM ONLINE
                </span>
            </div>
        </header>
    );
}

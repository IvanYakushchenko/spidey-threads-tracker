import { useNavigate, useLocation } from "react-router-dom";
import InteractiveHangingSpider from "./HangingSpider";

export default function Header() {
    const navigate = useNavigate();
    const location = useLocation();

    const getRoleSubtitle = () => {
        if (location.pathname === "/control"){
            return "NED LEEDS";
        } 
        else if (location.pathname === "/threads"){
            return "SPIDER-MAN";
        }
        return "TACTICAL NETWORK";
    };

    return (
        <header className="relative w-full max-w-5xl flex justify-between items-center border-b-2 border-white/60 pb-3 mb-6">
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
                <div className="flex flex-col">
                    <span className="font-pixel text-[10px] bg-white text-red-600 px-3 py-1.5 rounded font-bold hidden sm:inline-flex items-center gap-2">
                        SYSTEM ONLINE
                        <span className="relative flex h-2 w-2 shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                    </span>
                </div>
            </div>

            <InteractiveHangingSpider />
        </header>
    );
}
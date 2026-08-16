import { useState } from "react";
import spideyLogo from "../assets/images/spider-man.png";
import nedLogo from "../assets/images/ned.png";
import starkIndustryLogo from "../assets/images/Stark_Industries_Logo.png";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import HangingSpider from "../components/HangingSpider";


function App() {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState(
        localStorage.getItem("userRole") || null
    );

    const handleCardSelect = (role) => {
        setSelectedRole(role);
    };

    const handleAuthorize = () => {
        if (!selectedRole) return;

        localStorage.setItem("userRole", selectedRole);

        if (selectedRole === "ned") {
            navigate("/control");
        } else if (selectedRole === "spidey") {
            navigate("/threads");
        }
    };

    return (
        <main className="relative min-h-screen bg-red-600 flex flex-col items-center p-4 overflow-hidden">
            <div 
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(255, 255, 255, 0.2) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(255, 255, 255, 0.2) 1px, transparent 1px)
                    `,
                    backgroundSize: "24px 24px"
                }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.35)_100%)] pointer-events-none" />
            <header className="relative z-10 w-full max-w-2xl flex justify-center items-center border-b-2 border-white/60 pb-2 mb-4">
                <h1 className="font-pixel text-white text-xs tracking-wider uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.5)]">
                    spidey-threads-tracker
                </h1>
                <HangingSpider />
            </header>

            <div className="relative z-10 w-full max-w-md flex flex-col items-center my-auto">
                <h1 className="font-pixel text-white text-2xl mb-6 text-center tracking-wide uppercase drop-shadow-[0_4px_0_rgba(0,0,0,0.4)]">
                    Authorize
                </h1>

                <div className="relative w-full bg-slate-200 border-4 border-red-800 p-5 flex flex-col gap-3 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.5)]">
                    
                    {/* SPIDER-MAN CARD */}
                    <button
                        type="button"
                        onClick={() => handleCardSelect("spidey")}
                        className={`w-full p-3 border-2 transition-all flex items-center gap-3 text-left rounded-lg cursor-pointer ${
                            selectedRole === "spidey"
                                ? "bg-red-600 text-white border-red-900 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] scale-[1.01]"
                                : "bg-red-50 border-red-200 hover:bg-red-100 hover:border-red-500"
                        }`}
                    >
                        <div className="w-12 h-12 bg-white border border-red-300 flex items-center justify-center shrink-0 rounded shadow-sm">
                            <img
                                src={spideyLogo}
                                alt="Spider-Man Logo"
                                className="w-8 h-8 object-contain pixelated"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span
                                className={`font-pixel text-xs ${
                                    selectedRole === "spidey"
                                        ? "text-white"
                                        : "text-red-600"
                                }`}
                            >
                                SPIDER-MAN
                            </span>
                            <span
                                className={`font-hud text-base leading-none mt-1 ${
                                    selectedRole === "spidey"
                                        ? "text-red-100"
                                        : "text-red-900"
                                }`}
                            >
                                Friendly neighbour
                            </span>
                        </div>
                    </button>

                    {/* NED LEEDS CARD */}
                    <button
                        type="button"
                        onClick={() => handleCardSelect("ned")}
                        className={`w-full p-3 border-2 transition-all flex items-center gap-3 text-left rounded-lg cursor-pointer ${
                            selectedRole === "ned"
                                ? "bg-red-600 text-white border-red-900 shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] scale-[1.01]"
                                : "bg-red-50 border-red-200 hover:bg-red-100 hover:border-red-500"
                        }`}
                    >
                        <div className="w-12 h-12 bg-white border border-red-300 flex items-center justify-center shrink-0 rounded shadow-sm">
                            <img
                                src={nedLogo}
                                alt="Ned Leeds Logo"
                                className="w-8 h-8 object-contain pixelated"
                            />
                        </div>
                        <div className="flex flex-col">
                            <span
                                className={`font-pixel text-xs ${
                                    selectedRole === "ned"
                                        ? "text-white"
                                        : "text-red-600"
                                }`}
                            >
                                NED LEEDS
                            </span>
                            <span
                                className={`font-hud text-base leading-none mt-1 ${
                                    selectedRole === "ned"
                                        ? "text-red-100"
                                        : "text-red-900"
                                }`}
                            >
                                Guy in the Chair
                            </span>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={handleAuthorize}
                        disabled={!selectedRole}
                        className={`
                            mt-2 w-full py-3.5 px-4
                            font-pixel text-xs tracking-widest uppercase
                            rounded-lg transition-all duration-150 relative overflow-hidden
                            ${
                                selectedRole
                                    ? "bg-red-600 hover:bg-red-500 text-white shadow-[0_4px_0_0_#991b1b] hover:shadow-[0_2px_0_0_#991b1b] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none cursor-pointer border-2 border-red-400"
                                    : "bg-slate-300 text-slate-500 border-2 border-slate-400 cursor-not-allowed shadow-[0_4px_0_0_#94a3b8]"
                            }
                        `}
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            <span>Log In</span>
                            {selectedRole && <span className="animate-pulse ml-1 mb-1.5">►</span>}
                        </span>
                    </button>
                </div>
            </div>

            <Footer />
        </main>
    );
}

export default App;
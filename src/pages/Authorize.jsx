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

    const handleSelectRole = (role) => {
        setSelectedRole(role);
        localStorage.setItem("userRole", role);

        if (role === "ned") {
            navigate("/control");
            console.log("ned");
        } else if (role === "spidey") {
            navigate("/threads");
            console.log("spider man");
        }
    };

    return (
        <main className="min-h-screen bg-red-600 flex flex-col items-center p-4">
            <header className="relative w-full max-w-2xl flex justify-center items-center border-b-2 border-white/60 pb-2 mb-4">
                <h1 className="font-pixel text-white text-xs tracking-wider uppercase">
                    spidey-threads-tracker
                </h1>

                <HangingSpider />
            </header>

            <div className="w-full max-w-md flex flex-col items-center my-auto">
                <h1 className="font-pixel text-white text-2xl mb-6 text-center tracking-wide uppercase">
                    Authorize
                </h1>

                <div className="w-full bg-slate-200 border-4 border-red-700 p-4 flex flex-col gap-3 rounded-xl shadow-lg">
                    {/* SPIDER-MAN CARD */}
                    <button
                        onClick={() => handleSelectRole("spidey")}
                        className={`w-full p-3 border-2 transition-colors flex items-center gap-3 text-left rounded-lg ${
                            selectedRole === "spidey"
                                ? "bg-red-600 text-white"
                                : "bg-red-50 border-red-200 hover:bg-red-100 hover:border-red-500"
                        }`}
                    >
                        <div className="w-12 h-12 bg-white border border-red-300 flex items-center justify-center shrink-0 rounded">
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
                        onClick={() => handleSelectRole("ned")}
                        className={`w-full p-3 border-2 transition-colors flex items-center gap-3 text-left rounded-lg ${
                            selectedRole === "ned"
                                ? "bg-red-600 text-white"
                                : "bg-red-50 border-red-200 hover:bg-red-100 hover:border-red-500"
                        }`}
                    >
                        <div className="w-12 h-12 bg-white border border-red-300 flex items-center justify-center shrink-0 rounded">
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
                </div>
            </div>
            <Footer />
        </main>
    );
}

export default App;
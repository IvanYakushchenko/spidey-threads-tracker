import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import filterRed from "../assets/filters/filter_red.png";
import filterGreen from "../assets/filters/filter_green.png";
import filterWhite from "../assets/filters/filter_white.png";

const SEVERITY_CONFIG = {
    HIGH: {
        label: "HIGH SEVERITY",
        icon: filterRed,
        bgColor: "bg-red-600",
        borderColor: "border-red-600",
    },
    MEDIUM: {
        label: "MEDIUM SEVERITY",
        icon: filterGreen,
        bgColor: "bg-emerald-600",
        borderColor: "border-emerald-600",
    },
    LOW: {
        label: "LOW SEVERITY",
        icon: filterWhite,
        bgColor: "bg-slate-500",
        borderColor: "border-slate-500",
    },
};

function Threads({ threads = [], onDeleteThread }) {
    const [filter, setFilter] = useState("ALL");
    const [acceptedId, setAcceptedId] = useState(null);

    const filteredThreads = threads.filter((thread) => {
        if (filter === "ALL") return true;
        return thread.severity === filter;
    });

    return (
        <div className="relative h-screen bg-red-600 p-4 text-white flex flex-col justify-between items-center overflow-hidden">
            {/* BACKGROUND GRID PATTERN & VIGNETTE FROM AUTHORIZATION PAGE */}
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

            <Header />

            <main className="relative z-10 w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0 my-auto py-2">
                <section className="bg-white border-4 border-red-700 p-4 rounded-xl text-red-900 shadow-[0_10px_25px_rgba(0,0,0,0.3)] md:col-span-1 overflow-y-auto max-h-full flex flex-col justify-between">
                    <div>
                        <h2 className="font-pixel text-xs text-red-600 mb-3 pb-1 border-b-2 border-red-200 uppercase flex items-center justify-between">
                            <span>Suit Status</span>
                            <span className="font-hud text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded border border-red-300">
                                ONLINE
                            </span>
                        </h2>

                        <div className="space-y-2 font-hud text-xs bg-red-50 p-2.5 rounded-lg border-2 border-red-200 mb-3">
                            <div className="flex justify-between items-center">
                                <span className="text-red-900 font-bold">Model:</span>
                                <span className="text-emerald-900 font-bold font-pixel text-[10px]">Nano-0.61</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-red-900 font-bold">Web-Fluid:</span>
                                <span className="text-emerald-600 font-bold font-pixel text-[10px]">94%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-red-900 font-bold">GPS Link:</span>
                                <span className="text-red-600 font-bold font-pixel text-[10px]">STARK-SAT-04</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-red-900 font-bold">Active Target:</span>
                                <span className="text-orange-600 font-bold font-pixel text-[10px] truncate max-w-[100px]">
                                    {acceptedId ? threads.find((t) => t.id === acceptedId)?.title || "EN ROUTE" : "NONE"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto pt-3">
                        <label className="block text-[10px] font-bold uppercase mb-1 font-hud">
                            Filter Scanner Feed
                        </label>
                        <div className="flex flex-col gap-1.5 font-hud">
                            {["ALL", "HIGH", "MEDIUM", "LOW"].map((level) => {
                                const isSelected = filter === level;
                                const count = level === "ALL" 
                                    ? threads.length 
                                    : threads.filter((t) => t.severity === level).length;

                                return (
                                    <button
                                        key={level}
                                        type="button"
                                        onClick={() => setFilter(level)}
                                        className={`flex items-center justify-between px-2.5 py-1.5 rounded border-2 transition-all cursor-pointer ${
                                            isSelected
                                                ? "border-red-600 bg-red-100 shadow-sm ring-1 ring-red-400 font-bold"
                                                : "border-red-200 bg-red-50 opacity-70 hover:opacity-100"
                                        }`}
                                    >
                                        <span className="font-pixel text-[9px] text-red-900 uppercase">
                                            {level === "ALL" ? "ALL THREATS" : `${level} SEVERITY`}
                                        </span>
                                        <span className="font-pixel text-[9px] bg-red-200 text-red-800 px-1.5 py-0.5 rounded">
                                            {count}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {/* RIGHT COLUMN */}
                <section className="bg-white border-4 border-red-700 p-4 rounded-xl text-red-900 shadow-[0_10px_25px_rgba(0,0,0,0.3)] md:col-span-2 flex flex-col min-h-0 h-full">
                    <div className="flex justify-between items-center mb-3 pb-1 border-b-2 border-red-200 shrink-0">
                        <h2 className="font-pixel text-xs text-red-600 uppercase flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                            </span>
                            Incoming Scanner Alerts ({filteredThreads.length})
                        </h2>
                        <span className="font-hud text-xs text-red-400">
                            NYC POLICE FREQ 10-13
                        </span>
                    </div>

                    {filteredThreads.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-red-400">
                            <p className="font-pixel text-xs">
                                ALL QUIET IN NEW YORK CITY
                            </p>
                            <p className="font-hud text-xs mt-1">
                                No active threats match the current scanner filter.
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2.5 overflow-y-auto flex-1 pr-1">
                            {filteredThreads.map((thread) => {
                                const severityDetails =
                                    SEVERITY_CONFIG[thread.severity] ||
                                    SEVERITY_CONFIG.HIGH;
                                const isTargeted = acceptedId === thread.id;

                                return (
                                    <div
                                        key={thread.id}
                                        className={`p-2.5 border-2 rounded-lg flex justify-between items-start gap-4 transition-all ${
                                            isTargeted
                                                ? "border-orange-500 bg-orange-50 shadow-md ring-1 ring-orange-400"
                                                : "border-red-200 bg-red-50"
                                        }`}
                                    >
                                        <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="relative flex h-2 w-2 shrink-0">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                                                </span>

                                                <span className="font-pixel text-xs text-red-700 uppercase truncate">
                                                    {thread.title}
                                                </span>

                                                <span className="inline-flex items-center gap-1 font-pixel text-[9px] px-1.5 py-0.5 rounded bg-red-200 text-red-900 border border-red-300">
                                                    <img
                                                        src={severityDetails.icon}
                                                        alt={thread.severity}
                                                        className="w-3.5 h-3.5 object-contain pixelated shrink-0"
                                                    />
                                                    {thread.severity}
                                                </span>
                                            </div>

                                            {thread.description && (
                                                <p className="font-hud text-xs text-red-900 pl-4">
                                                    {thread.description}
                                                </p>
                                            )}

                                            <div className="font-hud text-[10px] text-red-400 pl-4 flex gap-3 mt-0.5">
                                                <span>GPS: [{thread.lat}, {thread.lng}]</span>
                                                <span className="text-orange-600 font-bold">EST: 2 mins swing time</span>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-1.5 shrink-0">
                                            <button
                                                onClick={() => setAcceptedId(isTargeted ? null : thread.id)}
                                                className={`font-pixel text-[9px] px-2 py-1 rounded transition-colors uppercase border ${
                                                    isTargeted
                                                        ? "bg-orange-500 text-white border-orange-600 font-bold"
                                                        : "bg-red-100 hover:bg-red-200 text-red-900 border-red-300"
                                                }`}
                                            >
                                                {isTargeted ? "Locking GPS..." : "Intercept"}
                                            </button>

                                            <button
                                                onClick={() => onDeleteThread(thread.id)}
                                                className="font-pixel text-[9px] bg-red-200 hover:bg-red-600 hover:text-white text-red-800 px-2 py-1 rounded transition-colors uppercase"
                                            >
                                                Neutralized
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Threads;
import { useState } from "react";
import Header from "../components/Header";
import LocationPickerMap from "../components/LocationPickerMap";
import Footer from "../components/Footer";

// Asset references for severity badges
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

function Control({ threads = [], onAddThread, onDeleteThread }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [severity, setSeverity] = useState("HIGH");
    const [lat, setLat] = useState(40.758);
    const [lng, setLng] = useState(-73.9855);

    const handleSelectLocation = (selectedLat, selectedLng) => {
        setLat(Number(selectedLat.toFixed(4)));
        setLng(Number(selectedLng.toFixed(4)));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newThread = {
            id: Date.now(),
            title: title.trim(),
            description: description.trim(),
            severity,
            lat: parseFloat(lat),
            lng: parseFloat(lng),
            status: "ACTIVE",
        };

        onAddThread(newThread);
        setTitle("");
        setDescription("");
    };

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
                {/* LEFT COLUMN */}
                <section className="bg-white border-4 border-red-700 p-4 rounded-xl text-red-900 shadow-[0_10px_25px_rgba(0,0,0,0.3)] md:col-span-1 overflow-y-auto max-h-full">
                    <h2 className="font-pixel text-xs text-red-600 mb-3 pb-1 border-b-2 border-red-200 uppercase">
                        + Dispatch Threat
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-2.5 font-hud"
                    >
                        <div>
                            <label className="block text-[10px] font-bold uppercase mb-0.5">
                                Threat Title
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. Bank Heist"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full p-1.5 border-2 border-red-300 rounded focus:outline-none focus:border-red-600 text-xs bg-red-50 text-red-900"
                            />
                        </div>

                        {/* SEVERITY LEVEL SELECTOR WITH PIXEL LABELS */}
                        <div>
                            <label className="block text-[10px] font-bold uppercase mb-1">
                                Severity Level
                            </label>
                            <div className="grid grid-cols-3 gap-1.5">
                                {Object.entries(SEVERITY_CONFIG).map(
                                    ([key, config]) => {
                                        const isSelected = severity === key;
                                        return (
                                            <button
                                                key={key}
                                                type="button"
                                                onClick={() => setSeverity(key)}
                                                className={`flex items-center justify-center gap-1 p-1 rounded border-2 transition-all cursor-pointer ${
                                                    isSelected
                                                        ? `${config.borderColor} bg-red-100 shadow-sm ring-1 ring-red-400`
                                                        : "border-red-200 bg-red-50 opacity-70 hover:opacity-100"
                                                }`}
                                            >
                                                <img
                                                    src={config.icon}
                                                    alt={key}
                                                    className="w-4 h-4 object-contain pixelated shrink-0"
                                                />
                                                <span className="font-pixel text-[9px] text-red-900 uppercase">
                                                    {key}
                                                </span>
                                            </button>
                                        );
                                    }
                                )}
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase mb-0.5">
                                Pin Location on Map
                            </label>
                            <LocationPickerMap
                                lat={lat}
                                lng={lng}
                                onSelectLocation={handleSelectLocation}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-[10px] font-bold uppercase mb-0.5">
                                    Latitude
                                </label>
                                <input
                                    type="number"
                                    step="any"
                                    value={lat}
                                    onChange={(e) =>
                                        setLat(parseFloat(e.target.value) || 0)
                                    }
                                    className="w-full p-1 border-2 border-red-300 rounded focus:outline-none focus:border-red-600 text-xs bg-red-50 text-red-900"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-bold uppercase mb-0.5">
                                    Longitude
                                </label>
                                <input
                                    type="number"
                                    step="any"
                                    value={lng}
                                    onChange={(e) =>
                                        setLng(parseFloat(e.target.value) || 0)
                                    }
                                    className="w-full p-1 border-2 border-red-300 rounded focus:outline-none focus:border-red-600 text-xs bg-red-50 text-red-900"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-bold uppercase mb-0.5">
                                Intel / Notes
                            </label>
                            <textarea
                                rows="2"
                                placeholder="Details for Spidey..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                className="w-full p-1.5 border-2 border-red-300 rounded focus:outline-none focus:border-red-600 text-xs bg-red-50 resize-none text-red-900"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className={`
                                mt-1 w-full py-3 px-4
                                font-pixel text-xs tracking-widest uppercase
                                rounded-lg transition-all duration-150 relative overflow-hidden
                                bg-red-600 hover:bg-red-500 text-white shadow-[0_4px_0_0_#991b1b] hover:shadow-[0_2px_0_0_#991b1b] hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none cursor-pointer border-2 border-red-400
                            `}
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                <span>Broadcast Threat</span>
                                {title.trim() && (
                                    <span className="animate-pulse ml-1">
                                        ►
                                    </span>
                                )}
                            </span>
                        </button>
                    </form>
                </section>

                {/* RIGHT COLUMN */}
                <section className="bg-white border-4 border-red-700 p-4 rounded-xl text-red-900 shadow-[0_10px_25px_rgba(0,0,0,0.3)] md:col-span-2 flex flex-col min-h-0 h-full">
                    <div className="flex justify-between items-center mb-3 pb-1 border-b-2 border-red-200 shrink-0">
                        <h2 className="font-pixel text-xs text-red-600 uppercase flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                            </span>
                            Active Threads ({threads.length})
                        </h2>
                        <span className="font-hud text-xs text-red-400">
                            TACTICAL FEED
                        </span>
                    </div>

                    {threads.length === 0 ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-red-400">
                            <p className="font-pixel text-xs">
                                NO ACTIVE THREATS DISPATCHED
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2.5 overflow-y-auto flex-1 pr-1">
                            {threads.map((thread) => {
                                const severityDetails =
                                    SEVERITY_CONFIG[thread.severity] ||
                                    SEVERITY_CONFIG.HIGH;

                                return (
                                    <div
                                        key={thread.id}
                                        className="p-2.5 border-2 border-red-200 bg-red-50 rounded-lg flex justify-between items-start gap-4"
                                    >
                                        <div className="flex flex-col gap-0.5">
                                            <div className="flex items-center gap-2">
                                                <span className="relative flex h-2 w-2 shrink-0">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                                                </span>

                                                <span className="font-pixel text-xs text-red-700 uppercase">
                                                    {thread.title}
                                                </span>

                                                {/* PIXEL LABEL BADGE */}
                                                <span className="inline-flex items-center gap-1 font-pixel text-[9px] px-1.5 py-0.5 rounded bg-red-200 text-red-900 border border-red-300">
                                                    <img
                                                        src={
                                                            severityDetails.icon
                                                        }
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
                                            <span className="font-hud text-[10px] text-red-400 pl-4">
                                                GPS: [{thread.lat},{" "}
                                                {thread.lng}]
                                            </span>
                                        </div>

                                        <button
                                            onClick={() =>
                                                onDeleteThread(thread.id)
                                            }
                                            className="font-pixel text-[9px] bg-red-200 hover:bg-red-600 hover:text-white text-red-800 px-2 py-1 rounded transition-colors shrink-0 uppercase"
                                        >
                                            Resolve
                                        </button>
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

export default Control;
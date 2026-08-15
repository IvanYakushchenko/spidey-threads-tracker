import { useState } from "react";
import Header from "../components/Header";
import LocationPickerMap from "../components/LocationPickerMap";
import Footer from "../components/Footer";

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
        <div className="h-screen bg-red-600 p-4 text-white flex flex-col justify-between items-center overflow-hidden">
            <Header />
            <main className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0 my-auto py-2">
                {/* LEFT COLUMN */}
                <section className="bg-white border-4 border-red-700 p-4 rounded-xl text-red-900 shadow-lg md:col-span-1 overflow-y-auto max-h-full">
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

                        <div>
                            <label className="block text-[10px] font-bold uppercase mb-0.5">
                                Severity Level
                            </label>
                            <select
                                value={severity}
                                onChange={(e) => setSeverity(e.target.value)}
                                className="w-full p-1.5 border-2 border-red-300 rounded focus:outline-none focus:border-red-600 text-xs bg-red-50 font-bold text-red-900"
                            >
                                <option value="LOW">LOW SEVERITY</option>
                                <option value="MEDIUM">MEDIUM SEVERITY</option>
                                <option value="HIGH">HIGH SEVERITY</option>
                            </select>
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
                            className="w-full py-2 bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-pixel text-xs rounded transition-all uppercase tracking-wider mt-1 shadow"
                        >
                            Broadcast Threat
                        </button>
                    </form>
                </section>

                {/* RIGHT COLUMN */}
                <section className="bg-white border-4 border-red-700 p-4 rounded-xl text-red-900 shadow-lg md:col-span-2 flex flex-col min-h-0 h-full">
                    <div className="flex justify-between items-center mb-3 pb-1 border-b-2 border-red-200 shrink-0">
                        <h2 className="font-pixel text-xs text-red-600 uppercase flex items-center gap-2">
                            {/* Live section status dot */}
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
                            <p className="font-hud text-xs mt-1">
                                Click on the map on the left to set coordinates
                                and broadcast intel.
                            </p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-2.5 overflow-y-auto flex-1 pr-1">
                            {threads.map((thread) => (
                                <div
                                    key={thread.id}
                                    className="p-2.5 border-2 border-red-200 bg-red-50 rounded-lg flex justify-between items-start gap-4"
                                >
                                    <div className="flex flex-col gap-0.5">
                                        <div className="flex items-center gap-2">
                                            {/* Pulse Dot Indicator */}
                                            <span className="relative flex h-2 w-2 shrink-0">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                                            </span>

                                            <span className="font-pixel text-xs text-red-700 uppercase">
                                                {thread.title}
                                            </span>
                                            <span
                                                className={`text-[9px] font-pixel px-1.5 py-0.5 rounded text-white ${
                                                    thread.severity === "HIGH"
                                                        ? "bg-red-600"
                                                        : thread.severity ===
                                                            "MEDIUM"
                                                          ? "bg-orange-500"
                                                          : "bg-yellow-500"
                                                }`}
                                            >
                                                {thread.severity}
                                            </span>
                                        </div>
                                        {thread.description && (
                                            <p className="font-hud text-xs text-red-900 pl-4">
                                                {thread.description}
                                            </p>
                                        )}
                                        <span className="font-hud text-[10px] text-red-400 pl-4">
                                            GPS: [{thread.lat}, {thread.lng}]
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
                            ))}
                        </div>
                    )}
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default Control;

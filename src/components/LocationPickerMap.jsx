import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// openstreetmap

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

function ClickHandler({ onSelectLocation }) {
    useMapEvents({
        click(e) {
            onSelectLocation(e.latlng.lat, e.latlng.lng);
        },
    });
    return null;
}

export default function LocationPickerMap({ lat, lng, onSelectLocation }) {
    const position = [lat || 40.758, lng || -73.9855];

    return (
        <div className="w-full h-45 rounded border-2 border-red-300 overflow-hidden shadow-inner my-2">
            <MapContainer
                center={position}
                zoom={13}
                scrollWheelZoom={true}
                className="w-full h-full"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <ClickHandler onSelectLocation={onSelectLocation} />
                <Marker position={position} />
            </MapContainer>
        </div>
    );
}

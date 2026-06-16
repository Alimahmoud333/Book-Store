import { useEffect, useState } from "react";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import { useToast } from "../../../context/ToastContext";
import {
  LoadScript,
  GoogleMap,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";

export default function StoreLocationsPage() {
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(customer.storeLocations.length === 0);
  const [selected, setSelected] = useState(null);
  const [center, setCenter] = useState({ lat: 33.8938, lng: 35.5018 });

  async function loadLocations() {
    try {
      const res = await API.get("/customer/store-locations");
      dispatch({ type: "SET_STORE_LOCATIONS", payload: res.data });
    } catch {
      showToast("Failed to load store locations", "danger");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!customer.storeLocations.length) {
      loadLocations();
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const mapContainerStyle = {
    width: "100%",
    height: "500px",
    borderRadius: "12px",
  };

  function handleSelectLocation(id) {
    const loc = customer.storeLocations.find((l) => l.id === parseInt(id));
    if (loc) {
      setCenter({
        lat: parseFloat(loc.latitude),
        lng: parseFloat(loc.longitude),
      });
      setSelected(loc);
    }
  }

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-warning">Store Locations</h2>

      <div className="mb-3">
        <label className="form-label fw-bold">Choose a Store Location</label>
        <select
          className="form-select"
          onChange={(e) => handleSelectLocation(e.target.value)}>
          <option value="">-- Select Location --</option>
          {customer.storeLocations.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.name} - {loc.city || loc.address}
            </option>
          ))}
        </select>
      </div>

      <div
        className="card shadow-lg border-0 mb-4"
        style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
        <div className="card-body">
          <LoadScript googleMapsApiKey={googleMapsApiKey}>
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={center}
              zoom={12}>
              {customer.storeLocations.map((loc) => (
                <Marker
                  key={loc.id}
                  position={{
                    lat: parseFloat(loc.latitude),
                    lng: parseFloat(loc.longitude),
                  }}
                  onClick={() => setSelected(loc)}
                />
              ))}

              {selected && (
                <InfoWindow
                  position={{
                    lat: parseFloat(selected.latitude),
                    lng: parseFloat(selected.longitude),
                  }}
                  onCloseClick={() => setSelected(null)}>
                  <div>
                    <h6 className="fw-bold">{selected.name}</h6>
                    <p className="mb-1">{selected.address}</p>
                    <p className="mb-0">📞 {selected.phone}</p>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          </LoadScript>
        </div>
      </div>

      <div className="row">
        {customer.storeLocations.map((loc) => (
          <div key={loc.id} className="col-md-4 mb-3">
            <div
              className="card shadow-lg border-0 h-100"
              style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
              <div className="card-body">
                <h5 className="fw-bold text-warning">{loc.name}</h5>
                <p className="text-light">{loc.address}</p>
                <p className="mb-0">📞 {loc.phone}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

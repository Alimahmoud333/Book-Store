import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../../api/axios";
import {
  LoadScript,
  GoogleMap,
  Marker,
  InfoWindow,
} from "@react-google-maps/api";

export default function AdminOrderMapPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function fetchOrder() {
      try {
        const res = await API.get(`/admin/orders/${id}`);
        setOrder(res.data); 
      } catch (error) {
        console.error("Failed to load order", error);
      }
    }
    fetchOrder();
  }, [id]);

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const mapContainerStyle = {
    width: "100%",
    height: "500px",
    borderRadius: "12px",
  };

  const center = order?.address?.latitude
    ? {
        lat: parseFloat(order.address.latitude),
        lng: parseFloat(order.address.longitude),
      }
    : { lat: 33.8938, lng: 35.5018 }; 

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-warning mb-4">Order #{id} Location</h2>

      {order ? (
        <LoadScript googleMapsApiKey={googleMapsApiKey}>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={center}
            zoom={14}>
            {order.address?.latitude && order.address?.longitude && (
              <Marker
                position={{
                  lat: parseFloat(order.address.latitude),
                  lng: parseFloat(order.address.longitude),
                }}
                onClick={() => setSelected(order)}
              />
            )}
            {selected && (
              <InfoWindow
                position={{
                  lat: parseFloat(selected.address.latitude),
                  lng: parseFloat(selected.address.longitude),
                }}
                onCloseClick={() => setSelected(null)}>
                <div>
                  <h6 className="fw-bold">Customer: {order.user?.name}</h6>
                  <p>Phone: {order.address?.phone}</p>
                  <p>
                    Address: {order.address?.street_address},{" "}
                    {order.address?.city}
                  </p>
                  <p>Status: {order.status}</p>
                </div>
              </InfoWindow>
            )}
          </GoogleMap>
        </LoadScript>
      ) : (
        <p className="text-light">Loading order location...</p>
      )}
    </div>
  );
}

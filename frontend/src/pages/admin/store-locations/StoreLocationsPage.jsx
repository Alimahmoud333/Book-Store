import { useEffect, useMemo, useState } from "react";
import API from "../../../api/axios";

import { useAdmin, useAdminDispatch } from "../../../context/AdminContext";
import { useToast } from "../../../context/ToastContext";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

export default function StoreLocationsPage() {
  const admin = useAdmin();
  const dispatch = useAdminDispatch();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
    latitude: "",
    longitude: "",
  });

  const mapContainerStyle = {
    width: "100%",
    height: "300px",
  };

  const center = {
    lat: 33.8938,
    lng: 35.5018,
  };

  // =================================
  // GET LOCATIONS
  // =================================
  async function getLocations() {
    try {
      dispatch({ type: "SET_LOADING", payload: true });

      const res = await API.get("/admin/store-locations");

      dispatch({
        type: "SET_STORE_LOCATIONS",
        payload: res.data,
      });
    } catch (error) {
      showToast("Failed to load store locations", "danger");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  useEffect(() => {
    getLocations();
  }, []);

  // =================================
  // CREATE LOCATION
  // =================================
  async function handleCreate(e) {
    e.preventDefault();

    try {
      const res = await API.post("/admin/store-locations", form);

      dispatch({
        type: "ADD_STORE_LOCATION",
        payload: res.data.store,
      });

      showToast("Store location created successfully", "success");

      setForm({
        name: "",
        address: "",
        phone: "",
        latitude: "",
        longitude: "",
      });
      setShowCreateModal(false);
    } catch (error) {
      showToast(error.response?.data?.message || "Create failed", "danger");
    }
  }

  // =================================
  // UPDATE LOCATION
  // =================================
  async function handleUpdate() {
    try {
      const res = await API.post(
        `/admin/store-locations/${selectedLocation.id}`,
        selectedLocation,
      );

      dispatch({
        type: "UPDATE_STORE_LOCATION",
        payload: res.data.store,
      });

      showToast("Store location updated successfully", "success");
      setShowEditModal(false);
    } catch {
      showToast("Update failed", "danger");
    }
  }

  // =================================
  // DELETE LOCATION
  // =================================
  async function handleDelete() {
    try {
      await API.delete(`/admin/store-locations/${selectedLocation.id}`);

      dispatch({
        type: "DELETE_STORE_LOCATION",
        payload: selectedLocation.id,
      });

      showToast("Store location deleted successfully", "success");
      setShowDeleteModal(false);
    } catch {
      showToast("Delete failed", "danger");
    }
  }

  // =================================
  // SEARCH
  // =================================
  const filteredLocations = useMemo(() => {
    return admin.storeLocations.filter((loc) =>
      loc.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, admin.storeLocations]);

  return (
    <div className="container-fluid py-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">Store Locations</h2>
          <p className="text-muted">Manage store branches</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}>
          + Add Location
        </button>
      </div>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Search locations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LOCATIONS LIST */}
      <div className="row g-4">
        {filteredLocations.map((loc) => (
          <div key={loc.id} className="col-md-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="fw-bold">{loc.name}</h5>
                <p className="text-muted">{loc.address}</p>
                <p>📞 {loc.phone}</p>
                <p>
                  Lat: {loc.latitude} | Lng: {loc.longitude}
                </p>

                <div className="d-flex gap-2 mt-3">
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => {
                      setSelectedLocation(loc);
                      setShowEditModal(true);
                    }}>
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => {
                      setSelectedLocation(loc);
                      setShowDeleteModal(true);
                    }}>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE MODAL */}
      {showCreateModal && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Add Store Location</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                />
              </div>
              <form onSubmit={handleCreate}>
                <div className="modal-body">
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Address"
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                  />
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                  />

                  {/* GOOGLE MAP */}
                  <LoadScript googleMapsApiKey={googleMapsApiKey}>
                    <GoogleMap
                      mapContainerStyle={mapContainerStyle}
                      center={center}
                      zoom={12}
                      onClick={(e) => {
                        const lat = e.latLng.lat();
                        const lng = e.latLng.lng();
                        setForm({ ...form, latitude: lat, longitude: lng });
                      }}>
                      {form.latitude && form.longitude && (
                        <Marker
                          position={{
                            lat: parseFloat(form.latitude),
                            lng: parseFloat(form.longitude),
                          }}
                          draggable={true}
                          onDragEnd={(e) => {
                            const lat = e.latLng.lat();
                            const lng = e.latLng.lng();
                            setForm({ ...form, latitude: lat, longitude: lng });
                          }}
                        />
                      )}
                    </GoogleMap>
                  </LoadScript>

                  {/* SHOW SELECTED COORDINATES */}
                  <input
                    type="text"
                    className="form-control mb-3 mt-3"
                    placeholder="Latitude"
                    value={form.latitude}
                    readOnly
                  />
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Longitude"
                    value={form.longitude}
                    readOnly
                  />
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowCreateModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {showEditModal && selectedLocation && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Edit Store Location</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowEditModal(false)}
                />
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-3"
                  value={selectedLocation.name}
                  onChange={(e) =>
                    setSelectedLocation({
                      ...selectedLocation,
                      name: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  className="form-control mb-3"
                  value={selectedLocation.address}
                  onChange={(e) =>
                    setSelectedLocation({
                      ...selectedLocation,
                      address: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  className="form-control mb-3"
                  value={selectedLocation.phone}
                  onChange={(e) =>
                    setSelectedLocation({
                      ...selectedLocation,
                      phone: e.target.value,
                    })
                  }
                />

                {/* GOOGLE MAP */}
                <LoadScript googleMapsApiKey={googleMapsApiKey}>
                  <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    center={{
                      lat: parseFloat(selectedLocation.latitude) || 33.8938,
                      lng: parseFloat(selectedLocation.longitude) || 35.5018,
                    }}
                    zoom={12}
                    onClick={(e) => {
                      const lat = e.latLng.lat();
                      const lng = e.latLng.lng();
                      setSelectedLocation({
                        ...selectedLocation,
                        latitude: lat,
                        longitude: lng,
                      });
                    }}>
                    {selectedLocation.latitude &&
                      selectedLocation.longitude && (
                        <Marker
                          position={{
                            lat: parseFloat(selectedLocation.latitude),
                            lng: parseFloat(selectedLocation.longitude),
                          }}
                          draggable={true}
                          onDragEnd={(e) => {
                            const lat = e.latLng.lat();
                            const lng = e.latLng.lng();
                            setSelectedLocation({
                              ...selectedLocation,
                              latitude: lat,
                              longitude: lng,
                            });
                          }}
                        />
                      )}
                  </GoogleMap>
                </LoadScript>

                {/* SHOW SELECTED COORDINATES */}
                <input
                  type="text"
                  className="form-control mb-3 mt-3"
                  placeholder="Latitude"
                  value={selectedLocation.latitude}
                  readOnly
                />
                <input
                  type="text"
                  className="form-control mb-3"
                  placeholder="Longitude"
                  value={selectedLocation.longitude}
                  readOnly
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleUpdate}>
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* DELETE MODAL */}
      {showDeleteModal && selectedLocation && (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content border-0 shadow">
              <div className="modal-header">
                <h5 className="modal-title">Delete Store Location</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowDeleteModal(false)}
                />
              </div>
              <div className="modal-body">
                Are you sure you want to delete <b>{selectedLocation.name}</b>?
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowDeleteModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import { useToast } from "../../../context/ToastContext";
import { LoadScript, GoogleMap, Marker } from "@react-google-maps/api";
import BookAliCard from "../../../components/BookAliCard";
import { IMAGE_URL } from "../../../constant";


export default function CheckoutPage() {
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    country: "Lebanon",
    city: "",
    street_address: "",
    postal_code: "0000",
    latitude: "",
    longitude: "",
    payment_method: "cash",
  });

  const total = useMemo(() => {
    return customer.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [customer.cart]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
function validateForm(form) {
  const newErrors = {};

  // Function to count characters without spaces
  const countCharacters = (text) => {
    return text.replace(/\s/g, "").length;
  };

  /*
  =========================================
  Full Name
  =========================================
  */

  const fullName = form.full_name.trim();

  if (countCharacters(fullName) < 6) {
    newErrors.full_name =
      "Full name must contain at least 6 letters (spaces are not counted).";
  } else if (/\d/.test(fullName)) {
    newErrors.full_name = "Full name cannot contain numbers.";
  }

  /*
  =========================================
  Phone
  =========================================
  */

  const phoneRegex = /^(03|70|71|76|78|79|81)\d{6}$/;

  if (!phoneRegex.test(form.phone.trim())) {
    newErrors.phone = "Phone must be a valid Lebanese number (8 digits).";
  }

  /*
  =========================================
  Country
  =========================================
  */

  if (form.country.trim().toLowerCase() !== "lebanon") {
    newErrors.country = "Country must be Lebanon.";
  }

  /*
  =========================================
  City
  =========================================
  */

  const city = form.city.trim();

  if (countCharacters(city) === 0) {
    newErrors.city = "City is required.";
  } else if (/\d/.test(city)) {
    newErrors.city = "City cannot contain numbers.";
  }

  /*
  =========================================
  Street Address
  =========================================
  */

  const street = form.street_address.trim();

  if (countCharacters(street) < 10) {
    newErrors.street_address =
      "Street address must contain at least 10 characters (spaces are not counted).";
  }

  /*
  =========================================
  Postal Code
  =========================================
  */

  const postal = form.postal_code.trim();

  if (postal !== "") {
    const postalRegex = /^\d{4}$/;

    if (!postalRegex.test(postal)) {
      newErrors.postal_code = "Postal code must be exactly 4 digits.";
    }
  }

  /*
  =========================================
  Payment Method
  =========================================
  */

if (!["cash", "stripe"].includes(form.payment_method)) {
  newErrors.payment_method = "Invalid payment method.";
}

/*
=========================================
Location (Required)
=========================================
*/

if (!form.latitude || !form.longitude) {
  newErrors.location = "Please select your location on the map.";
}

  return newErrors;
  
}


  async function placeOrder(e) {
    e.preventDefault();
    const validationErrors = validateForm(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/customer/orders", form);
      dispatch({ type: "ADD_ORDER", payload: res.data.order });
      dispatch({ type: "CLEAR_CART" });
      showToast("Order created successfully", "success");
      if (form.payment_method === "stripe" && res.data.payment_url) {
        window.location.href = res.data.payment_url;
        return;
      }
      navigate("/customer/orders");
    } catch (error) {
      showToast(
        error.response?.data?.message || "Failed to create order",
        "danger"
      );
    } finally {
      setLoading(false);
    }
  }

  if (!customer.cart.length) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">Your cart is empty.</div>
      </div>
    );
  }

  const recentOrdersCount = customer.orders.filter((order) => {
    const orderDate = new Date(order.created_at);
    const now = new Date();
    const diffHours = (now - orderDate) / (1000 * 60 * 60);
    return diffHours <= 48;
  }).length;

  const googleMapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const mapContainerStyle = {
    width: "100%",
    height: "300px",
    borderRadius: "12px",
  };
  const center = {
    lat: form.latitude ? parseFloat(form.latitude) : 33.8938,
    lng: form.longitude ? parseFloat(form.longitude) : 35.5018,
  };

  return (
    <div className="container py-5">
      <div className="row g-4 align-items-stretch">
        <div className="col-lg-8">
          <div
            className="card shadow-lg border-0 rounded-4 h-70"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="card-body">
              <h3 className="fw-bold mb-4 text-warning">
                Shipping Information
              </h3>
              <form onSubmit={placeOrder}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="full_name"
                      className={`form-control ${errors.full_name ? "is-invalid" : ""}`}
                      value={form.full_name}
                      onChange={handleChange}
                      required
                    />
                    {errors.full_name && (
                      <div className="invalid-feedback">{errors.full_name}</div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      name="phone"
                      className={`form-control ${errors.phone ? "is-invalid" : ""}`}
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                    {errors.phone && (
                      <div className="invalid-feedback">{errors.phone}</div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Country</label>
                    <input
                      type="text"
                      name="country"
                      className={`form-control ${errors.country ? "is-invalid" : ""}`}
                      value={form.country}
                      readOnly
                    />
                    {errors.country && (
                      <div className="invalid-feedback">{errors.country}</div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="city"
                      className={`form-control ${errors.city ? "is-invalid" : ""}`}
                      value={form.city}
                      onChange={handleChange}
                      required
                    />
                    {errors.city && (
                      <div className="invalid-feedback">{errors.city}</div>
                    )}
                  </div>
                  <div className="col-12">
                    <label className="form-label">Street Address</label>
                    <textarea
                      rows="3"
                      name="street_address"
                      className={`form-control ${errors.street_address ? "is-invalid" : ""}`}
                      value={form.street_address}
                      onChange={handleChange}
                      required
                    />
                    {errors.street_address && (
                      <div className="invalid-feedback">
                        {errors.street_address}
                      </div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Postal Code</label>
                    <input
                      type="text"
                      name="postal_code"
                      className={`form-control ${errors.postal_code ? "is-invalid" : ""}`}
                      value={form.postal_code}
                      onChange={handleChange}
                    />
                    {errors.postal_code && (
                      <div className="invalid-feedback">
                        {errors.postal_code}
                      </div>
                    )}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Payment Method</label>
                    <select
                      name="payment_method"
                      className={`form-select ${errors.payment_method ? "is-invalid" : ""}`}
                      value={form.payment_method}
                      onChange={handleChange}
                      required>
                      <option value="cash">Cash On Delivery</option>
                      <option value="stripe">Stripe</option>
                    </select>
                    {errors.payment_method && (
                      <div className="invalid-feedback">
                        {errors.payment_method}
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label className="form-label">Select Location:</label>
                  <LoadScript googleMapsApiKey={googleMapsApiKey}>
                    <GoogleMap
                      mapContainerStyle={mapContainerStyle}
                      center={center}
                      zoom={12}
                      onClick={(e) => {
                        const lat = e.latLng.lat();
                        const lng = e.latLng.lng();

                        setForm({
                          ...form,
                          latitude: lat,
                          longitude: lng,
                        });

                        setErrors({
                          ...errors,
                          location: null,
                        });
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

                  {errors.location && (
                    <div className="text-danger mt-2">{errors.location}</div>
                  )}
                </div>

                <button
                  disabled={loading || recentOrdersCount >= 2}
                  className="btn mt-4 w-100 fw-bold"
                  style={{
                    background: "linear-gradient(90deg,#b8860b,#ffd700)",
                    color: "#fff",
                    borderRadius: "8px",
                  }}>
                  {recentOrdersCount >= 2
                    ? "Order limit reached (2 in 48h)"
                    : loading
                      ? "Processing..."
                      : "Place Order"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div
            className="card shadow-lg border-0 rounded-4 h-80 mt-3"
            style={{ backgroundColor: "#2b2b2b", color: "#fff" }}>
            <div className="card-body">
              <h4 className="fw-bold mb-4 text-warning">Order Summary</h4>
              <div className="row g-3">
                {customer.cart.map((item) => (
                  <div key={item.id} className="col-12">
                    <BookAliCard
                      image={
                        item.book?.image
                          ? `${IMAGE_URL}${item.book.image}`
                          : null
                      }
                      title={item.book?.title}
                      subtitle={`Qty: ${item.quantity}`}
                      link={`/customer/books/${item.book?.id}`}
                      buttonText={`$${(item.price * item.quantity).toFixed(2)}`}
                    />
                  </div>
                ))}
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <h5>Total</h5>
                <h5 className="text-success">${total.toFixed(2)}</h5>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

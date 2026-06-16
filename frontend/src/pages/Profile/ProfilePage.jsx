import { useAuth } from "../../Contexts/AuthContext";
import { useState } from "react";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
  });

  async function handleUpdate() {
    await updateProfile(form);
    alert("Profile updated");
  }

  return (
    <div className="text-white col-md-6 mx-auto bg-dark p-4 rounded">
      <h3>Profile</h3>

      <input
        className="form-control mb-2"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        className="form-control mb-2"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />

      <button className="btn btn-warning w-100" onClick={handleUpdate}>
        Update
      </button>
    </div>
  );
}

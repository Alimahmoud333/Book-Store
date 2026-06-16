import { useEffect, useMemo, useState } from "react";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import { useToast } from "../../../context/ToastContext";
import BookAliCard from "../../../components/BookAliCard"; 
import { IMAGE_URL } from "../../../constant";


export default function AuthorsPage() {
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();
  const { showToast } = useToast();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(customer.authors.length === 0);

  useEffect(() => {
    if (!customer.authors.length) {
      loadAuthors();
    }
  }, []);

  async function loadAuthors() {
    try {
      const res = await API.get("/customer/authors");
      dispatch({ type: "SET_AUTHORS", payload: res.data });
    } catch (error) {
      showToast("Failed to load authors", "danger");
    } finally {
      setLoading(false);
    }
  }

  const filteredAuthors = useMemo(() => {
    return customer.authors.filter((author) =>
      author.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, customer.authors]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  return (
    <div className="container py-5">


         
      <div className="mb-4">
        <h2 className="fw-bold text-warning">Authors</h2>
        <p className="text-light">Browse and discover famous authors</p>
      </div>


      {/* SEARCH */}
      <div className=" border-0 shadow-lg rounded-4 mb-4">
        <div className="card-body">
          <input
            style={{
              background: "linear-gradient(90deg,#667eea,#764ba2)",
              color: "#fff",
            }}
            className="form-control form-control-lg"
            placeholder="Search author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Authors Grid */}
      <div className="row g-4">
        {filteredAuthors.map((author) => (
          <div key={author.id} className="col-md-4 col-lg-3">
            <BookAliCard
              image={
                author.image
                  ? `${IMAGE_URL}${author.image}`
                  : "https://placehold.co/200x200"
              }
              title={author.name}
              subtitle={`Born: ${author.birthdate || "Unknown"} | Age: ${author.age || "N/A"}`}
              link={`/customer/authors/${author.id}`}
              buttonText="View Details"
            />
          </div>
        ))}
        {filteredAuthors.length === 0 && (
          <div className="text-center text-muted">No authors found</div>
        )}
      </div>
    </div>
  );
}

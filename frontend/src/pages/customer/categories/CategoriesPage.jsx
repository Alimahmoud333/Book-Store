import { useEffect, useState, useMemo } from "react";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import BookAliCard from "../../../components/BookAliCard";
import { IMAGE_URL } from "../../../constant";


export default function CategoriesPage() {
  const customer = useCustomer();
  const dispatch = useCustomerDispatch();

  const [categories, setCategories] = useState(customer.categories);
  const [search, setSearch] = useState("");

  async function getCategories() {
    try {
      const res = await API.get("/customer/categories");
      setCategories(res.data);
      dispatch({
        type: "SET_CATEGORIES",
        payload: res.data,
      });
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (customer.categories.length) {
      setCategories(customer.categories);
    }
    getCategories();
  }, []);

  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [categories, search]);

  return (
    <div className="container py-5">
      <div className="mb-4">
        <h2 className="fw-bold text-warning">Book Categories</h2>
        <p className="text-light">Browse books by category</p>
      </div>

      <div className="position-relative mb-4">
        <input
          type="text"
          className="form-control ps-5"
          placeholder="Search category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            borderRadius: "12px",
            padding: "12px",
            fontSize: "1rem",
            background: "linear-gradient(90deg,#667eea,#764ba2)",
            color: "#fff",
          }}
        />
        <span
          style={{
            position: "absolute",
            left: "15px",
            top: "50%",
            transform: "translateY(-50%)",
            color: "#aaa",
            fontSize: "1.2rem",
          }}>
          <i className="bi bi-search"></i>
        </span>
      </div>

      <div className="row g-4">
        {filteredCategories.map((category) => (
          <div key={category.id} className="col-md-4 col-lg-3">
            <BookAliCard
              image={
                category.image
                  ? `${IMAGE_URL}${category.image}`
                  : "https://placehold.co/600x400"
              }
              title={category.name}
              subtitle={`${category.books?.length || 0} Books`}
              link={`/customer/categories/${category.id}`}
              buttonText="View Details"
            />
          </div>
        ))}
        {filteredCategories.length === 0 && (
          <div className="text-center text-muted">No categories found</div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../../api/axios";
import {
  useCustomer,
  useCustomerDispatch,
} from "../../../context/CustomerContext";
import { useToast } from "../../../context/ToastContext";
import BookAliCard from "../../../components/BookAliCard"; 
import { IMAGE_URL } from "../../../constant";


export default function CategoryDetailsPage() {
  const { id } = useParams();
  const { categories } = useCustomer();
  const dispatch = useCustomerDispatch();
  const { showToast } = useToast();

  const cachedCategory = categories.find((c) => c.id == id) || null;
  const [category, setCategory] = useState(cachedCategory);
  const [loading, setLoading] = useState(!cachedCategory);

  async function getCategory() {
    try {
      const res = await API.get(`/customer/categories/${id}`);
      setCategory(res.data);

      const updatedCategories = categories.map((c) =>
        c.id == id ? res.data : c,
      );
      dispatch({ type: "SET_CATEGORIES", payload: updatedCategories });
    } catch (error) {
      showToast("Failed to load category", "danger");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getCategory();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" />
      </div>
    );
  }

  if (!category) {
    return (
      <div className="container py-5">
        <h3>Category Not Found</h3>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className=" border-0 mb-2">
        <div className="card-body">
          <h2 className="fw-bold">{category.name}</h2>
          <p className="text-white">{category.books?.length || 0} Books</p>
        </div>
      </div>
      <hr />

      <div className="row g-4">
        {category.books?.map((book) => (
          <div key={book.id} className="col-md-4 col-lg-3">
            <BookAliCard
              image={
                book.image
                  ? `${IMAGE_URL}${book.image}`
                  : "https://placehold.co/600x400"
              }
              title={book.title}
              subtitle={book.author?.name}
              link={`/customer/books/${book.id}`}
              buttonText="View Book"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

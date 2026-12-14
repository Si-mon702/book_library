import {
  HashRouter,
  Routes,
  Route,
  Link,
  Outlet,
  useParams,
  useSearchParams
} from "react-router-dom";

import BookCard from "./BookCard";
import "./App.css";

function Home() {
  return (
    <div>
      <h1>Welcome to Book Library</h1>
      <p>Explore our collection of books.</p>
      <Link to="/books">View Catalog</Link>
    </div>
  );
}

function BookCatalog() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");

  return (
    <div>
      <h1>Book Catalog</h1>

      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/books">All Books</Link> |{" "}
        <Link to="/books?genre=fiction">Fiction</Link> |{" "}
        <Link to="/books?genre=science">Science</Link>
      </nav>

      {genre && <h3>Selected genre: {genre}</h3>}

      <Outlet />

      <div className="book-container">
        <BookCard
          title="The Secret Garden"
          author="Frances Hodgson Burnett"
          genre="Fiction"
          availability="Available"
          url="/books/BK01"
        />

        <BookCard
          title="A Brief History of Time"
          author="Stephen Hawking"
          genre="Science"
          availability="On loan"
          url="/books/BK02"
        />

        <BookCard
          title="The Time Machine"
          author="H. G. Wells"
          genre="Fiction"
          availability="Available"
          url="/books/BK03"
        />

        <BookCard
          title="Cosmos"
          author="Carl Sagan"
          genre="Science"
          availability="Available"
          url="/books/BK04"
        />
      </div>
    </div>
  );
}

function BookDetails() {
  const { id } = useParams();

  return <h2>Book ID: {id}</h2>;
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/books" element={<BookCatalog />}>
          <Route path=":id" element={<BookDetails />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;
import { Link } from "react-router-dom";
import "./notFound.scss";

export const NotFound = () => {
    return (
        <div className="not-found-container">
          <h1>404</h1>
          <h2>Oops! Page not found</h2>
          <p>The page you are looking for doesn’t exist or was moved.</p>
          <Link to="/" className="home-button">
            Go Home
          </Link>
        </div>
      );
};

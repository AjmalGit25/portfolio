import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import SEO from "../components/SEO";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5">

      <SEO
        title="404 - Page Not Found | Ajmal Hussain"
        description="The page you are looking for doesn't exist or has been moved."
        path="/404"
        noIndex
      />

      <span className="text-5xl">😪</span>
      <h1 className='text-9xl font-bold text-red-500 mb-5'>404</h1>
      <p className="text-3xl font-medium text-white/80">Page Not Found</p>
      <p className='text-[11px] sm:text-sm md:text-lg text-white/50'>Oops! The page you are looking for doesn't exist or has been moved.</p>

      <Link to={`/`}
        className="border border-blue-400 px-5 py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-white hover:text-blue-600"
      >
        Go to Home
      </Link>
    </div>
  );
}

export default NotFound;

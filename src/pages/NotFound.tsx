import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          <div className="max-w-md mx-auto text-center">
            <h1 className="text-6xl font-serif font-bold text-primary mb-4">404</h1>
            <h2 className="text-2xl font-serif mb-4">Page Not Found</h2>
            <p className="text-muted-foreground mb-8">
              The page you are looking for does not exist or has been moved.
            </p>
            <Button asChild>
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Go to Homepage
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;

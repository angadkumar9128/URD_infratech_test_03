import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const RoutePageSync = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return null;
};

export default RoutePageSync;

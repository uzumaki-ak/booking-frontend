import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { MStripe } from "@/components/ui/MStripe";

export const NotFoundPage = () => (
  <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
    <p className="label-uppercase text-[var(--color-muted)]">Error 404</p>
    <h1 className="display-2xl mt-4 text-white">Off the map.</h1>
    <p className="mt-6 max-w-md body-light">
      The page you tried to load doesn't exist. Re-route below.
    </p>
    <MStripe className="my-12 w-48" />
    <Link to="/">
      <Button variant="primary" size="lg">
        Back to Experts
      </Button>
    </Link>
  </div>
);

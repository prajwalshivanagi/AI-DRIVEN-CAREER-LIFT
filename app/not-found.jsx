import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[100vh] px-4 text-center">
      <h1 className="text-6xl font-bold gradient-title2 mb-4">Whoops!</h1>
      <h2 className="text-2xl font-semibold mb-4">Looks like you're a bit lost.</h2>
      <p className="text-gray-600 mb-8">
        The page you’re trying to reach doesn’t seem to exist anymore or maybe it was moved somewhere else.
      </p>
      <Link href="/">
        <Button>Take Me Home</Button>
      </Link>
    </div>
  );
}

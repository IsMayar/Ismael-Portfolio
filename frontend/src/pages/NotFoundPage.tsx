import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AnimatedBackground } from "../components/effects/AnimatedBackground";
import { buttonVariants } from "../components/ui/button";
import { cn } from "../lib/utils";

export function NotFoundPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-4 py-20">
      <AnimatedBackground variant="hero" />
      <motion.div
        className="relative z-10 max-w-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <p className="text-sm font-semibold uppercase text-primary">404 / Page not found</p>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">This route is not part of the build.</h1>
        <p className="mt-5 leading-7 text-muted-foreground">
          The page may have moved, or the address may be incomplete. The portfolio is one click away.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link className={cn(buttonVariants())} to="/">
            <Home className="h-4 w-4" />
            Go home
          </Link>
          <button className={cn(buttonVariants({ variant: "outline" }))} type="button" onClick={() => window.history.back()}>
            <ArrowLeft className="h-4 w-4" />
            Go back
          </button>
        </div>
      </motion.div>
    </main>
  );
}

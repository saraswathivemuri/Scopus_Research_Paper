import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/conference-tracks")({
  beforeLoad: () => {
    throw redirect({ to: "/session-tracks" });
  },
});

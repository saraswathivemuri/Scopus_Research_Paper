import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/speaker-application")({
  beforeLoad: () => {
    throw redirect({ to: "/apply-to-speak" });
  },
});

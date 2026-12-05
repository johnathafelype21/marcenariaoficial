import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Tela em branco" }] }),
  component: Index,
});

function Index() {
  return <div className="min-h-screen bg-white" />;
}

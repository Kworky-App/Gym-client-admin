import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
	component: Home,
});

function Home() {
	return (
		<div className="flex min-h-screen flex-col">
			<header className="border-b border-border px-8 py-4">
				<p className="text-sm text-muted-foreground">Gym Client Admin</p>
				<h1 className="text-lg font-semibold">Tableau de bord</h1>
			</header>

			<main className="flex flex-1 flex-col gap-4 p-8">
				<h2 className="text-3xl font-bold">Bienvenue</h2>
				<p className="text-muted-foreground">
					Modifiez <code>src/routes/index.tsx</code> pour commencer.
				</p>
			</main>
		</div>
	);
}

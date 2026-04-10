<script lang="ts">
	import { Play, Plus, type LucideIcon } from "@lucide/svelte";
	import type { HTMLAttributes } from "svelte/elements";
	import Button from "./ui/button/button.svelte";
	import { cn } from "$lib/utils.js";
	import * as NavigationMenu from "$lib/components/ui/navigation-menu/index.js";
    import { useSimulationState } from "$lib/SimulationState.svelte";

	const simulationState = useSimulationState();

	const fileItems: ListItemProps[] = [
		{
			title: "Project Alpha",
			onclick: () => {},
			content: "Last edited 2 hours ago",
		},
		{
			title: "Project Beta",
			onclick: () => {},
			content: "Last edited yesterday",
		},
		{
			title: "Project Gamma",
			onclick: () => {},
			content: "Last edited last week",
		},
	];

	const settingsItems: ListItemProps[] = [
		{
			title: "Profile",
			onclick: () => {},
			content: "Manage your profile settings and preferences.",
		},
		{
			title: "Account",
			onclick: () => {},
			content:
				"View and edit your account information and security settings.",
		},
		{
			title: "Notifications",
			onclick: () => {},
			content: "Configure your notification preferences and alerts.",
		},
	];

	const components: ListItemProps[] = [
		{
			title: "Alert Dialog",
			onclick: () => {},
			content:
				"A modal dialog that interrupts the user with important content and expects a response.",
		},
		{
			title: "Hover Card",
			onclick: () => {},
			content:
				"For sighted users to preview content available behind a link.",
		},
		{
			title: "Progress",
			onclick: () => {},
			content:
				"Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
		},
		{
			title: "Scroll-area",
			onclick: () => {},
			content: "Visually or semantically separates content.",
		},
		{
			title: "Tabs",
			onclick: () => {},
			content:
				"A set of layered sections of content—known as tab panels—that are displayed one at a time.",
		},
		{
			title: "Tooltip",
			onclick: () => {},
			content:
				"A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
		},
	];

	type ListItemProps = HTMLAttributes<HTMLDivElement> & {
		Icon?: LucideIcon;
		title: string;
		onclick: () => void;
		content: string;
	};
</script>

{#snippet ListItem({
	Icon,
	title,
	content,
	onclick,
	class: className,
}: ListItemProps)}
	<li>
		<NavigationMenu.Link
			{onclick}
			class={cn(
				"hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground block space-y-1 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none",
				className,
			)}
		>
			<div class="text-sm leading-none font-medium">
				<Icon />
				{title}
			</div>
			<p class="text-muted-foreground line-clamp-2 text-sm leading-snug">
				{content}
			</p>
		</NavigationMenu.Link>
	</li>
{/snippet}

<NavigationMenu.Root viewport={false} class="z-10 flex justify-between max-w-full!">
	<NavigationMenu.List class="flex-wrap grow">
		<NavigationMenu.Item>
			<NavigationMenu.Trigger>Archivo</NavigationMenu.Trigger>
			<NavigationMenu.Content
				class="grid gap-2 p-4 w-75 md:w-100 lg:w-125 md:grid-cols-2"
			>
				<NavigationMenu.Link
					class="
						row-span-3 bg-neutral-200
						flex h-full w-full flex-col justify-end items-center rounded-md
						bg-linear-to-b p-4 no-underline outline-hidden select-none md:p-6
						focus:shadow-md focus:bg-accent focus:text-accent-foreground hover:shadow-md hover:bg-accent hover:text-accent-foreground
					"
				>
					<div class="flex-1 p-8">
						<Plus class="size-full" />
					</div>
					<div class="mt-4 mb-2 text-lg font-medium">
						Nuevo proyecto
					</div>
					<p class="text-muted-foreground text-sm leading-tight">
						Crea un nuevo proyecto vacío.
					</p>
				</NavigationMenu.Link>

				{#each fileItems as i, idx (idx)}
					{@render ListItem(i)}
				{/each}
			</NavigationMenu.Content>
		</NavigationMenu.Item>

		<NavigationMenu.Item>
			<NavigationMenu.Trigger>Components</NavigationMenu.Trigger>
			<NavigationMenu.Content
				class="grid gap-2 p-4 w-75 md:w-100 lg:w-125 md:grid-cols-2"
			>
				{#each components as component, i (i)}
					{@render ListItem({
						onclick: () => {},
						title: component.title,
						content: component.content,
					})}
				{/each}
			</NavigationMenu.Content>
		</NavigationMenu.Item>

		<NavigationMenu.Item>
			<NavigationMenu.Trigger>Ajustes</NavigationMenu.Trigger>
			<NavigationMenu.Content
				class="grid gap-2 p-4 w-75 md:w-100 lg:w-125 md:grid-cols-2"
			>
				{#each settingsItems as i, idx (idx)}
					{@render ListItem(i)}
				{/each}
			</NavigationMenu.Content>
		</NavigationMenu.Item>
	</NavigationMenu.List>

	<Button size="icon-lg" onclick={simulationState.run}>
		<Play />
	</Button>
</NavigationMenu.Root>

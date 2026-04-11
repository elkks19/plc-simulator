<script lang="ts">
 	import { Toggle } from "$lib/components/ui/toggle/index.js";
    import { useSimulationState } from "$lib/SimulationState.svelte";
    import { cn } from "$lib/utils";
    import { Play, Square } from "@lucide/svelte";
    import { buttonVariants } from "./ui/button";

	const simState = useSimulationState();
</script>

<Toggle
	aria-label="Run Simulation"
	bind:pressed={simState.running}
	class={cn(
		buttonVariants({ variant: "default" }),
		"rounded-full absolute bottom-12 right-12 z-10 size-12 cursor-pointer",
		"hover:bg-primary hover:text-primary-foreground focus-visible:ring-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground",
	)}
>
	{#if simState.running}
		<Square class="size-5" />
	{:else}
		<Play class="size-5" />
	{/if}
</Toggle>

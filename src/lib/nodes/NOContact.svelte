<script lang="ts">
	// import NoContactImg from "$lib/assets/noContact.svg?component";
	import noContactImg from "$lib/assets/noContact.png";
	import { Position, type NodeProps } from "@xyflow/svelte";
	import { Handle } from "@xyflow/svelte";

	let { data }: NodeProps = $props();
</script>

<div>
	<div class="aspect-square h-12 border border-solid rounded-md cursor-grab">
		<label
			class="absolute -top-7 w-full text-center text-xl"
			for="variableName"
		>
			{data.variableName || "??"}
		</label>

		<Handle class="size-2!" type="target" position={Position.Left} />

		<Handle class="size-2!" type="source" position={Position.Right} />

		<!-- <NoContactImg fill={data.energized ? "red" : "black"} class="icon" /> -->
		<img
			alt="Component icon"
			src={noContactImg}
			class="size-full"
			style="image-rendering: pixelated"
		/>
	</div>
</div>

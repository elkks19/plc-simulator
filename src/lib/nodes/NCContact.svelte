<script lang="ts">
	import ncContactImg from "$lib/assets/ncContact.png";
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

		<img
			alt="Component icon"
			src={ncContactImg}
			class="size-full"
			style="image-rendering: pixelated;"
		/>
	</div>
</div>

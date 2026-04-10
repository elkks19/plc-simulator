<script lang="ts">
	import ncRelayContactImg from "$lib/assets/nc-relay-contact.png";
	import { Position, type NodeProps } from "@xyflow/svelte";
	import { Handle } from "@xyflow/svelte";

	let { data }: NodeProps = $props();

	let variableName = $derived(data.variableName ?? "??");
</script>

<div class="aspect-video h-12 border border-solid rounded-md">
	<div>
		<label class="absolute -top-5 w-full text-center text-xl" for="text">
			{variableName}
		</label>

		<Handle id="input" class="size-2!" type="target" position={Position.Left} />

		<Handle class="size-2!" type="source" position={Position.Right} />

		<img alt="Component icon" src={ncRelayContactImg} class="size-full" />
	</div>
</div>

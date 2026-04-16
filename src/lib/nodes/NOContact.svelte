<script lang="ts">
	import noRelayContactImg from "$lib/assets/no-relay-contact.png";
	import { Position, type NodeProps } from "@xyflow/svelte";
	import { Handle } from "@xyflow/svelte";

	let { data }: NodeProps = $props();
</script>

<div>
	<div class="aspect-video h-12 border border-solid rounded-md cursor-grab">
		<label class="absolute -top-5 w-full text-center text-xl" for="text">
			{data.variableName || "??"}
		</label>

		<Handle
			id="input"
			class="size-2!"
			type="target"
			position={Position.Left}
		/>

		<Handle class="size-2!" type="source" position={Position.Right} />

		<img alt="Component icon" src={noRelayContactImg} class="size-full" />
	</div>
</div>

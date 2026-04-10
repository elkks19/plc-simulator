<script lang="ts">
	import { Position, type NodeProps } from "@xyflow/svelte";
	import { Handle } from "@xyflow/svelte";

	let { isConnectable }: NodeProps = $props();
</script>

<div class="normally-closed-contact-node">
	<div>
		<label for="text">+</label>

		<Handle
			id="output"
			type="source"
			position={Position.Bottom}
			class="w-2"
			{isConnectable}
		/>
	</div>
</div>

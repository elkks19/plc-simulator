<script lang="ts">
    import type { Node } from "@xyflow/svelte";

	let { node }: { node: Node }= $props();
</script>

<div>
	{node.id}
</div>

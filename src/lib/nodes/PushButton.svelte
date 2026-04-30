<script lang="ts">
	import pushButtonImg from "$lib/assets/pushButton.png";
	import { type NodeProps } from "@xyflow/svelte";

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

		<img
			alt="Component icon"
			src={pushButtonImg}
			class="size-full"
			style="image-rendering: pixelated;"
		/>
	</div>
</div>

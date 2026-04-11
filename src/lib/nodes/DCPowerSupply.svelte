<script lang="ts">
	import { Position, useSvelteFlow, type NodeProps } from "@xyflow/svelte";
	import { Handle } from "@xyflow/svelte";

	let { data, isConnectable }: NodeProps = $props();

	let { updateNodeData } = useSvelteFlow();

	import { onMount } from "svelte";

	let variableName = $state("");
</script>

<div class="normally-closed-contact-node">
	<div>
		<label for="text">{data.variableName}</label>

		<Handle
			id="input"
			type="target"
			position={Position.Right}
			class="w-2"
			{isConnectable}
		/>
		<Handle
			id="output"
			type="source"
			position={Position.Left}
			class="w-2"
			{isConnectable}
		/>
	</div>
</div>

<!-- <script lang="ts"> -->
<!--   import { SvelteFlow, Background, type Edge, type Node, Panel } from '@xyflow/svelte'; -->
 
<!--   function updateNode() { -->
<!--     nodes = nodes.map((node) => { -->
<!--       if (node.id === '1') { -->
<!--         return { -->
<!--           ...node, -->
<!--           data: { -->
<!--             ...node.data, -->
<!--             label: nodeName, -->
<!--           }, -->
<!--           style: `background: ${nodeBg}`, -->
<!--           hidden: nodeHidden, -->
<!--         }; -->
<!--       } -->
<!--       return node; -->
<!--     }); -->
<!--     edges = edges.map((edge) => { -->
<!--       if (edge.id === 'e1-2') { -->
<!--         return { -->
<!--           ...edge, -->
<!--           hidden: nodeHidden, -->
<!--         }; -->
<!--       } -->
<!--       return edge; -->
<!--     }); -->
<!--   } -->
 
<!--   updateNode(); -->
 
<!--   function updateNodeName(event) { -->
<!--     nodeName = event.target.value; -->
<!--     updateNode(); -->
<!--   } -->
 
<!--   function updateNodeBg(event) { -->
<!--     nodeBg = event.target.value; -->
<!--     updateNode(); -->
<!--   } -->
 
<!--   function updateNodeHidden(event) { -->
<!--     nodeHidden = event.target.checked; -->
<!--     updateNode(); -->
<!--   } -->
<!-- </script> -->
 
<!-- <SvelteFlow bind:nodes bind:edges fitView maxZoom={2}> -->
<!--   <Panel position="top-left" style="width: 200px;"> -->
<!--     <span class="xy-theme__label">label:</span> -->
<!--     <input value={nodeName} oninput={updateNodeName} class="xy-theme__input" /> -->
 
<!--     <span class="xy-theme__label">background:</span> -->
<!--     <input value={nodeBg} oninput={updateNodeBg} class="xy-theme__input" /> -->
 
<!--     <span class="xy-theme__label">hidden:</span> -->
<!--     <input type="checkbox" oninput={updateNodeHidden} class="xy-theme__checkbox" /> -->
<!--   </Panel> -->
<!--   <Background /> -->
<!-- </SvelteFlow> -->

<!-- <script lang="ts"> -->
<!--  import { Button } from "$lib/components/ui/button/index.js"; -->
<!--  import * as Sheet from "$lib/components/ui/sheet/index.js"; -->
<!--  import { buttonVariants } from "$lib/components/ui/button/index.js"; -->
<!--  import { Input } from "$lib/components/ui/input/index.js"; -->
<!--  import { Label } from "$lib/components/ui/label/index.js"; -->
<!-- </script> -->
 
<!-- <Sheet.Root> -->
<!--  <Sheet.Trigger class={buttonVariants({ variant: "outline" })} -->
<!--   >Open</Sheet.Trigger -->
<!--  > -->
<!--  <Sheet.Content side="right"> -->
<!--   <Sheet.Header> -->
<!--    <Sheet.Title>Edit profile</Sheet.Title> -->
<!--    <Sheet.Description> -->
<!--     Make changes to your profile here. Click save when you're done. -->
<!--    </Sheet.Description> -->
<!--   </Sheet.Header> -->
<!--   <div class="grid flex-1 auto-rows-min gap-6 px-4"> -->
<!--    <div class="grid gap-3"> -->
<!--     <Label for="name" class="text-end">Name</Label> -->
<!--     <Input id="name" value="Pedro Duarte" /> -->
<!--    </div> -->
<!--    <div class="grid gap-3"> -->
<!--     <Label for="username" class="text-end">Username</Label> -->
<!--     <Input id="username" value="@peduarte" /> -->
<!--    </div> -->
<!--   </div> -->
<!--   <Sheet.Footer> -->
<!--    <Button type="submit">Save changes</Button> -->
<!--    <Sheet.Close class={buttonVariants({ variant: "outline" })} -->
<!--     >Close</Sheet.Close -->
<!--    > -->
<!--   </Sheet.Footer> -->
<!--  </Sheet.Content> -->
<!-- </Sheet.Root> -->

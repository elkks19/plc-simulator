<script lang="ts">
	import { Button } from "$lib/components/ui/button/index.js";
	import * as Field from "$lib/components/ui/field/index.js";
	import { Input } from "$lib/components/ui/input/index.js";
	import { useSvelteFlow, type Node } from "@xyflow/svelte";

	const { updateNodeData } = useSvelteFlow();

	let { node }: { node: Node } = $props();
</script>

<div class="w-full max-w-md">
	<form>
		<Field.Group>
			<Field.Set>
				<Field.Legend>Contacto normalmente abierto</Field.Legend>
				<Field.Group>
					<Field.Field>
						<Field.Label for="variable-name">
							Nombre de la variable
						</Field.Label>
						<Input
							id="variable-name"
							value={node.data.variableName}
							oninput={(evt) => {
								updateNodeData(node.id, {
									variableName: evt.currentTarget.value,
								});
							}}
						/>
					</Field.Field>
					<div class="grid grid-cols-3 gap-4">
						<Field.Field class="col-span-2">
							<Field.Label for="checkout-7j9-card-number-uw1">
								Card Number
							</Field.Label>
							<Input
								id="checkout-7j9-card-number-uw1"
								placeholder="1234 5678 9012 3456"
								required
							/>
							<Field.Description
								>Enter your 16-digit number.</Field.Description
							>
						</Field.Field>
						<Field.Field class="col-span-1">
							<Field.Label for="checkout-7j9-cvv">CVV</Field.Label
							>
							<Input
								id="checkout-7j9-cvv"
								placeholder="123"
								required
							/>
						</Field.Field>
					</div>
				</Field.Group>
			</Field.Set>
			<Field.Separator />
			<Field.Set>
				<Field.Legend>Billing Address</Field.Legend>
				<Field.Description>
					The billing address associated with your payment method
				</Field.Description>
				<Field.Group>
					<Field.Field orientation="horizontal">
						<Field.Label
							for="checkout-7j9-same-as-shipping-wgm"
							class="font-normal"
						>
							Same as shipping address
						</Field.Label>
					</Field.Field>
				</Field.Group>
			</Field.Set>
			<Field.Separator />
			<Field.Set>
				<Field.Group>
					<Field.Field>
						<Field.Label for="checkout-7j9-optional-comments"
							>Comments</Field.Label
						>
					</Field.Field>
				</Field.Group>
			</Field.Set>
			<Field.Field orientation="horizontal">
				<Button type="submit">Submit</Button>
				<Button variant="outline" type="button">Cancel</Button>
			</Field.Field>
		</Field.Group>
	</form>
</div>

<script lang="ts">
	import * as Sheet from "$lib/components/ui/sheet/index.js";
	import { formsMap, type FormProps, type FormType } from '$lib/forms';

	let isOpen = $state(false);

	let activeForm = $state<{
		Form: (typeof formsMap)[FormType];
		props: FormProps<FormType>;
	} | null>(null);

	export function open<T extends FormType>(type: T, args: FormProps<T>) {
		activeForm = {
			Form: formsMap[type],
			props: args,
		} as {
			Form: (typeof formsMap)[T];
			props: FormProps<T>;
		};

		isOpen = true;
	}
</script>

<Sheet.Root bind:open={isOpen}>
	<Sheet.Content side="right">
		<Sheet.Header>
			<Sheet.Title>Configuración</Sheet.Title>
		</Sheet.Header>

		{#if activeForm}
			<activeForm.Form {...activeForm.props} />
		{/if}
	</Sheet.Content>

</Sheet.Root>

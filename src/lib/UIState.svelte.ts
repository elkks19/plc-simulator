import type { Node, Edge } from '@xyflow/svelte';
import { type FormProps, type FormType } from './forms';
import Sheet from "$lib/components/Sheet.svelte"

export class UIState {
	nodes = $state.raw<Node[]>([
		{ type: "noContact", id: "1", position: { x: 0, y: 0 }, data: { label: "1" } },
		{ id: "2", position: { x: 0, y: 100 }, data: { label: "2" } },
		{ type: "positivePower", id: "3", position: { x: 0, y: 0 }, data: { label: "1" } },
		{ type: "noContact", id: "4", position: { x: 0, y: 0 }, data: { label: "2" } },
	]);
	edges= $state.raw<Edge[]>([
		{ id: "e1-2", source: "1", target: "2", type: "step" },
	]);

	sheet = $state<Sheet | null>(null);

	openEditForm<T extends FormType>(type: T, args: FormProps<T>) {
		// TODO: handle this error
		if (!this.sheet) { return }
		this.sheet.open(type, args);
	}

	closeEditForm() {
		// TODO: handle this error
		if (!this.sheet) { return }
		this.sheet.close();
	}
}

let state: UIState | null = null;
export const useUIState = () => {
	if (!state) {
		state = new UIState();
	}

	return state;
}

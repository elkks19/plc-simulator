import { useUIState } from "./UIState.svelte";

export class SimulationState {
	running = $state(false);
	uiState = useUIState();

	constructor() {
		$effect(() => {
			console.log('running', this.running);
		})
	}

	topoSort() {
		console.log('test')
	}
}

let state: SimulationState | null = null;
export const useSimulationState = () => {
	if (!state) {
		state = new SimulationState();
	}
	return state;
}

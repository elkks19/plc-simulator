import { useSvelteFlow } from '@xyflow/svelte';

export class SimulationState {
	running = $state(false);

	run() {
		this.running = true;
	}
}

let state: SimulationState | null = null;
export const useSimulationState = () => {
	if (!state) {
		state = new SimulationState();
	}
	$effect(() => {
		console.log('running', state?.running);
	})
	return state;
}

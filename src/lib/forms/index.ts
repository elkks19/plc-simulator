import NOContactForm from "./NOContactForm.svelte";
import NCContactForm from "./NCContactForm.svelte";
import TimerForm from "./TimerForm.svelte";

export const formsMap = {
	noContact: NOContactForm,
	ncContact: NCContactForm,
	timer: TimerForm,
} as const;

export type FormsMap = typeof formsMap;
export type FormType = keyof FormsMap;

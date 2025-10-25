<script lang="ts">
	import { alerts } from '../../stores/alerts.store';
	import AlertUi from './alert-ui.svelte';
</script>

<div class="fixed right-4 bottom-4 z-50 flex flex-col space-y-2">
	{#each $alerts as item (item.id)}
		<AlertUi
			message={item.message}
			type={item.type}
			duration={item.duration}
			isVisible={true}
			onclose={() => alerts.remove(item.id)}
		/>
	{/each}
</div>

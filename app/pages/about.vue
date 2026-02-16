<template>
	<div>
		<PageTitle colorClass="text-red-500">About page</PageTitle>
		<div>{{ counter }}</div>
	</div>
</template>

<script lang="ts" setup>
	// useState() is global as opposed to ref()
	const counter = useState('count', () => 0);
</script>
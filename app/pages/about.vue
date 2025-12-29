<template>
	<h1>About page</h1>
	<div>{{ counter }}</div>
</template>

<script lang="ts" setup>
	// useState() is global as opposed to ref()
	const counter = useState('count', () => 0);
</script>
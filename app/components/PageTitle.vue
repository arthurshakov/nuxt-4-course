<template>
	<h1
		class="text-3xl font-black text-gray-100 text-shadow-2xs"
		:class="props.colorClass"
	>
		<slot />
	</h1>
</template>

<script lang="ts" setup>
interface PageTitleProps {
	colorClass?: string,
}

const props = withDefaults(defineProps<PageTitleProps>(), {
	colorClass: 'text-gray-100',
});
</script>

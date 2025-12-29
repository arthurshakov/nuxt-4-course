<template>
	Profile {{ profileId }}
</template>

<script type="ts" setup>
	const profileId = useRoute().params.profileId;

	definePageMeta({
		layout: 'profiles'
	})
</script>
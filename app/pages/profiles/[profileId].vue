<template>
	Profile {{ profileId }}
</template>

<script type="ts" setup>
	const profileId = useRoute().params.profileId;
</script>
<template>
	<div>
		<NuxtImg
			src="/img/traveler.webp"
			alt="Traveler"
			width="300"
			class="aspect-video"
			loading="lazy"
			placeholder
		/>

		<PageTitle>Hello world</PageTitle>

		<div>
			{{ counter }}
		</div>

		<button @click="counter++">Increment</button>

		<ClientOnly>

			<p v-if="pending">Loading...</p>
			
			<p v-if="error">THERE WAS AN ERROR: {{ error.data.message }}</p>
			
			<ul v-else class="list-disc list-inside p-4">
				<li v-for="fruit in data?.fruits" :key="fruit.id">{{ fruit.name }}</li>
			</ul>
		</ClientOnly>
	</div>
</template>

<script lang="ts" setup>
	// useState() is global as opposed to ref()
	const counter = useState('count', () => 0);

	const { data, pending, error } = await useFetch('/api/hello', {
		server: false,
	});

	useHead({
		title: "Nuxt-4 Project"
	});
</script>

<template>
	<div class="w-full">
		<section class="bg-blue-600 shadow-md p-4 h-[35rem] flex flex-col items-center justify-center">
			<h1 class="text-6xl font-bold">The best website</h1>

			<p class="text-slate-300 font-medium text-shadow-2xs tracking-tight">You've seen something this good</p>
		</section>

		<section @click="counter++" class="bg-[#7f6ffd] shadow-md p-4 h-[35rem] flex flex-col items-center justify-center gap-12 cursor-pointer hover:brightness-95 transition-all duration-300 ease-in-out">
			<div class="flex flex-col items-center justify-center select-none">

				<h2 class="text-6xl font-bold">{{ counter }} click<span v-if="counter !== 1">s</span></h2>
				
				<p class="text-slate-300 font-medium text-shadow-2xs tracking-tight">click me to increment</p>
			</div> 
		</section>

		<section class="bg-amber-600 shadow-md p-4 h-[35rem] flex flex-col items-center">
			<div class="h-1/4 flex items-center">
				<h2 class="text-6xl font-bold">Our list of fruits</h2>
			</div>

			<div class="text-xl p-4 text-neutral-200">
				<ClientOnly>
					<p v-if="pending">Loading...</p>
					
					<p v-if="error">THERE WAS AN ERROR: {{ error.data.message }}</p>
					
					<ul v-else class="list-disc list-inside p-4">
						<li v-for="fruit in data?.fruits" :key="fruit.id">{{ fruit.name }}</li>
					</ul>
				</ClientOnly>
			</div>

			<div>
				<NuxtImg
					class="rounded-xl shadow-lg mt-6 aspect-video"
					format="webp"
					src="/img/traveler.webp"
					alt="Traveler"
					width="300"
					loading="lazy"
					placeholder
				/>
			</div>
		</section>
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

<!-- <div>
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
</div> -->

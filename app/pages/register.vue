<template>
	<div class="p-4 flex justify-center items-center grow">
		<form
			action=""
			method="post"
			class="flex flex-col gap-6 items-center bg-neutral-800 border border-neutral-700 rounded-xl p-10"
			@submit.prevent="submitForm"
		>
			<div class="h-1/4 flex justify-center items-center">
				<h1 class="font-black text-4xl">Register</h1>
			</div>

			<div class="flex flex-col gap-5">
				<div class="flex flex-col gap-2 items-center justify-center">
					<label for="username" class="text-xs text-gray-500 font-bold uppercase">Username: </label>
					<input v-model="form.username" type="text" name="username" id="username">
				</div>
				
				<div class="flex flex-col gap-2 items-center justify-center">
					<label for="password" class="text-xs text-gray-500 font-bold uppercase">Password: </label>
					<input v-model="form.password" type="password" name="password" id="password" autocomplete="current-password">
				</div>
			</div>

			<button type="submit" class="px-6! w-full mt-6">Submit</button>

			<div v-if="error">{{ error }}</div>
		</form>

	</div>
</template>

<script setup lang="ts">
	const error = ref<string | null>(null);

	const form = reactive({
		username: '',
		password: '',
	});

	async function submitForm() {
		error.value = null;

		if (!form.username) {
			error.value = "You must specify a username!";
			return;
		}

		if (!form.password) {
			error.value = "You must specify a password!";
			return;
		}

		const result = await $fetch.raw('/api/auth/register', {
			method: 'POST',
			body: {username: form.username, password: form.password},
		})

		if (!result.ok) {
			error.value = 'Something went wrong whilst registering. Please contact the administrator.';
		}

		error.value = 'User successfully created. You may now login!';
	}
</script>

<style scoped>
	@import 'tailwindcss';

	input,
	button {
		@apply bg-neutral-700 border-neutral-500 border p-2 rounded-full;
	}
</style>
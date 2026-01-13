<template>
	<header class="flex justify-between p-4 bg-neutral-800">
		Website

		<nav class="flex gap-3">
			<NuxtLink to="/">Home</NuxtLink>
			<NuxtLink to="/about/">About</NuxtLink>

			<template v-if="!user">
				<NuxtLink to="/register/">Register</NuxtLink>
				<NuxtLink to="/login/">Login</NuxtLink>
			</template>
			<template v-else>
				{{ user.username }}
			</template>
		</nav>
	</header>
</template>

<script lang="ts" setup>
	interface User {
		username: string,
		id: number,
	}

	const user = ref<User | null>(null);

	onMounted(async () => {
		const token = useCookie('jwt_token');

		if (!token.value) {
			return;
		}

		const result = await $fetch('/api/auth/verifyToken', {
			method: 'POST',
			body: {token: token.value},
		})

		if (!result.success) {
			return;
		}

		user.value = (result.user as any) as User;
		console.log(result);
	});
</script>
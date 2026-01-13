<template>
	<header class="flex justify-between p-4 bg-neutral-800" :key="refreshKey">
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
	const refreshKey = useState<number>('navbarRefreshKey', () => 0);
	const user = ref<JwtUserInfo | null>(null);

	onMounted(async () => {
		await verifyAuthentication();
	});

	async function verifyAuthentication() {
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

		user.value = result.user;
		console.log(result);
	}

	watch(refreshKey, async () => {
		await verifyAuthentication();
	});
</script>
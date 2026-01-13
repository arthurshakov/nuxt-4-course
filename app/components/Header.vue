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
				<div @click="logout" class="hover:text-neutral-300 cursor-pointer">Logout</div>
				<divdiv>{{ user.username }}</divdiv>
			</template>
		</nav>
	</header>
</template>

<script lang="ts" setup>
	const refreshKey = useState<number>('navbarRefreshKey', () => 0);
	// const user = ref<JwtUserInfo | null>(null);

	const {data: user} = await useAsyncData('navbar-user', verifyAuthentication, {
		watch: [refreshKey],
	});

	async function logout() {
		useCookie('jwt_token').value = undefined;
		refreshKey.value++;
	}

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

		console.log(result);

		return result.user as JwtUserInfo;
	}
</script>
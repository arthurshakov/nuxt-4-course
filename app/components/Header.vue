<template>
	<header class="flex justify-between p-4 bg-neutral-800 shadow-md" :key="refreshKey">
		<NuxtLink to="/" class="font-black tracking-tighter">The best website</NuxtLink>

		<TransitionGroup tag="nav" class="flex gap-3" name="fade-nav">
			<NuxtLink to="/about/" key="about">About</NuxtLink>

			<template v-if="!user" key="guest">
				<NuxtLink to="/register/">Register</NuxtLink>
				<NuxtLink to="/login/">Login</NuxtLink>
			</template>

			<template v-else key="user">
				<div @click="logout" class="hover:text-neutral-300 cursor-pointer">Logout</div>
				<divdiv>{{ user.username }}</divdiv>
			</template>
		</TransitionGroup>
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
			return null;
		}

		const result = await $fetch('/api/auth/verifyToken', {
			method: 'POST',
			body: {token: token.value},
		})

		if (!result.success) {
			return null;
		}

		console.log(result);

		return result.user as JwtUserInfo;
	}
</script>

<style scoped>
.fade-nav-enter-active,
.fade-nav-leave-active {
	transition: opacity 0.5s, transform 0.5s;
}

.fade-nav-enter-from {
	opacity: 0;
	transform: translateY(-10px);
}

.fade-nav-leave-to {
	opacity: 0;
	transform: translateY(10px);
}

.fade-nav-leave-active {
	position: absolute;
	right: 0;
}
</style>
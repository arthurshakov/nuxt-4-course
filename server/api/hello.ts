const database = ['apples', 'pears', 'bananas'];

export default defineEventHandler(async (event) => {
	await new Promise((resolve) => setTimeout(resolve, 3000));

	// throw createError('OOPS!');

	return {
		database,
	}
});

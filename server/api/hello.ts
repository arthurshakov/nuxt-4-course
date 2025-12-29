import { fruitsTable } from "../db/schema";
import { useDrizzle } from "../utils/drizzle";

export default defineEventHandler(async (event) => {
	await new Promise((resolve) => setTimeout(resolve, 1000));

	// throw createError('OOPS!');

	const fruits = useDrizzle()
		.select()
		.from(fruitsTable)
		.all();

	return {
		fruits,
	}
});

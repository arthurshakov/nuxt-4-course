import { hash } from "bcrypt-ts";
import { useDrizzle } from "../../utils/drizzle";
import { usersTable } from "../../db/schema";

export default defineEventHandler(async (event) => {
	const { username, password } = await readBody(event);

	if (!(username && password)) {
		throw createError({
			statusCode: 400,
			message: 'Username and password must be provided with data body',
		});
	}

	const hashedPassword = await hash(password, 8);

	const db = useDrizzle();

	const insertResult = await db.insert(usersTable).values({
		username,
		password: hashedPassword,
	}).returning();

	return { insertResult };
});

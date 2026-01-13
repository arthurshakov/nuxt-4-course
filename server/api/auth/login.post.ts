import { compare, hash } from "bcrypt-ts";
import { useDrizzle } from "../../utils/drizzle";
import { usersTable } from "../../db/schema";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";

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

	const user = db.select()
		.from(usersTable)
		.where(eq(usersTable.username, username))
		.limit(1)
		.get()
	;

	if (!user) {
		throw createError({statusCode: 404, message: `User ${username} could not be found`})
	}

	if (!(await compare(password, user.password))) {
		throw createError({statusCode: 401, message: 'Invalid password'})
	}

	const token = jwt.sign({id: user.id, username: user.username}, process.env.JWT_PRIVATE!,
		{
			algorithm: 'HS256',
			expiresIn: '7d',
		}
	);

	return {token};
});

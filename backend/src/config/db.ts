import { neon } from "@neondatabase/serverless";

const sql = neon(`${process.env.DATABASE_URL}`);

export const checkDBConnection = async () => {
    await sql`SELECT 1`;
    console.log("DB connected successfully");
}

export default sql;
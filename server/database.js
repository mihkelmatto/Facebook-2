import { Pool } from "pg";

export const pool = new Pool({
    user: "facebook_user",
    password: "Facebook2",
    database: "Facebook-2",
    host: "localhost",
    port: "5432"
});

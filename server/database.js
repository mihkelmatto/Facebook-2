
/*
    initDatabase creates tables to an existing database

    Prerequisites:
    - the database already exists
    - pool's user has to have enough permissions (see creating a user)
    - it's recommended to use a dedicated user for the pool


    creating a user (run separately if it doesn't work):


    create user facebook_admin with password 'Facebook2';

    GRANT CONNECT ON DATABASE "Facebook-2" TO facebook_admin;

    GRANT USAGE, CREATE ON SCHEMA public TO facebook_admin;

    GRANT SELECT, INSERT, UPDATE, DELETE
    ON ALL TABLES IN SCHEMA public
    TO facebook_admin;

    GRANT USAGE, SELECT, UPDATE
    ON ALL SEQUENCES IN SCHEMA public
    TO facebook_admin;

    ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
    GRANT SELECT, INSERT, UPDATE, DELETE
    ON TABLES TO facebook_admin;

    ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
    GRANT USAGE, SELECT, UPDATE
    ON SEQUENCES TO facebook_admin;
*/

import { Pool } from "pg";

export const pool = new Pool({
    user: "facebook_admin",
    password: "Facebook2",
    database: "Facebook-2",
    host: "localhost",
    port: "5432"
});


export async function initDatabase(){
    try{
        await pool.query(
            `
            CREATE TABLE IF NOT EXISTS users(
                id serial NOT NULL PRIMARY KEY,
                email varchar(255) NOT NULL UNIQUE,
                username varchar(40) NOT NULL,
                password varchar(255) NOT NULL
            );
            `
        );

        // Add user role (user or admin)
        await pool.query(
            `
            ALTER TABLE users
            ADD COLUMN IF NOT EXISTS role varchar(10) NOT NULL DEFAULT 'user';
            `
        );

        await pool.query(
            `
            CREATE TABLE IF NOT EXISTS posts(
                id serial NOT NULL PRIMARY KEY,
                userid integer not null,
                time_created timestamp not null default current_timestamp,
                description varchar(5000) NOT NULL,

                foreign key (userid)
                    references users(id)
                    on delete cascade
            );
            `
        );

        await pool.query(
            `
            CREATE TABLE IF NOT EXISTS post_likes(
                userid integer not null,
                postid integer not null,

                primary key (userid, postid),

                foreign key (userid)
                    references users(id)
                    on delete cascade,

                foreign key (postid)
                    references posts(id)
                    on delete cascade
            );
            `
        );
    }
    catch(error){
        console.error("Database initialization failed");
        throw error;
    }
}

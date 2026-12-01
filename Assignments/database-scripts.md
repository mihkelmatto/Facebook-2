CREATE OR replace PROCEDURE create_users_table()
LANGUAGE plpgsql
AS $$
BEGIN
	CREATE TABLE IF NOT EXISTS users(
		id serial NOT NULL PRIMARY KEY,
		email varchar(255) NOT NULL UNIQUE,
		username varchar(40) NOT NULL,
		password varchar(255) NOT NULL
	);
END;
$$;


CREATE OR replace PROCEDURE create_posts_table()
LANGUAGE plpgsql
AS $$
BEGIN
	CREATE TABLE IF NOT EXISTS posts(
		id serial NOT NULL PRIMARY KEY,
		userid integer not null,
		time_created timestamp not null default current_timestamp,
		description varchar(5000) NOT NULL,
		
		foreign key (userid)
			references Users(id)
			on delete cascade
	);
END;
$$;


CREATE OR replace PROCEDURE create_post_likes_table()
LANGUAGE plpgsql
AS $$
BEGIN
	CREATE TABLE IF NOT EXISTS post_likes(
		userid integer not null,
		postid integer not null,
		
		primary key (userid, postid),
		
	    foreign key (userid)
	        references Users(id)
	        on delete cascade,
	
	    foreign key (postid)
	        references Posts(id)
	        on delete cascade
		);
END;
$$;



ALTER TABLE users
ADD CONSTRAINT users_email_unique UNIQUE (email);
# Homework 4 requirements
The main aim of this homework is to assess your capabilities concerning the use of Node.js, PostgreSQL database, JWT (Json web token), and Vue.js to create the front-end and back-end of a simple “secure” App.

a "protected" page means that only authenticated users can reach/access it.

Postgresql password: Facebook2

## Home
- is a protected page
- automatically fetches and presents all psts from the database (1 point)
- each listed post should be clickable, on which it should redirect you to a "post" page. (0.5 points)
- includes a functional logout button which redirects to login (1 point)
    + redirects
    - authentication

+ includes a link to addpost (0.5 points)
+ includes a button that deletes all posts from the database (2 points)
- should look close enough to the figure

## post
- is a protected page (0.5 points)
- should fetch and present a specific post from the database (1 point)
- button to update the post
- button to delete the post

## addpost
- is a protected page (0.5 points)
- should look close enough to the figure

## Contact us
- contains basic contact us information

## Signup
- on register, sends the credentials to the server (2 points)
    - the server checks if the user exists, and if not, adds the information to the database 
    - the page should look close enough the the figure

## login
- on login, authenticates the user and redirects to home. (2 points)
    + the login page should contain a button that redirects to signup
    - the page should look close enough to the figure

## done


# other
- add loading variables // queue to stores.
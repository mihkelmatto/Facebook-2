/*
    Simplifies http requests
    - Every request can be accessed with a keyword defined in apiUrl
    
    get(keyword, params)
    put(keyword, body)
*/

const BASE_URL = "http://localhost:3000/";

const apiUrl = (api) => {
    switch(api){
        case "USERDATA":
            return BASE_URL + "api/userdata";
        case "POSTSDATA":
            return BASE_URL + "api/postsdata";
        case "LIKEDATA":
            return BASE_URL + "api/likedata";
        case "AUTH":
            return BASE_URL + "api/auth";
        case "POSTDATA":
            return BASE_URL + "api/postdata"
        default:
            return "";
    }
};

export async function get(api, params = {}){
    const query = new URLSearchParams(params).toString();
    const url = apiUrl(api) + "?" + query;

    return await request(url, {method: 'GET'});
}

export async function put(api, body){
    const req = {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    }

    return await request(apiUrl(api), req);
}

export async function post(api, body){
    const req = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    }

    return await request(apiUrl(api), req);
}

async function request(url, req){
    try{
        const response = await fetch(url, req);
        if(!response.ok){
            console.log(`Request failed: ${response.status}`);
            return {};
        }
        return await response.json();
    }
    catch(error){
        console.log(error);
    }
}
/*
    Simplifies http requests
    - apiurl format can be found in the comments of server/routes/...
    
    get(apiurl, params)
    put(apiurl, body)
*/

const BASE_URL = "http://localhost:3000/api/";

export async function get(apiurl, params = {}){
    const query = new URLSearchParams(params).toString();
    const url = BASE_URL + apiurl + "?" + query;

    const req = {
        method: 'GET',
        credentials: 'include'
    }

    return await request(url, req);
}

export async function put(apiurl, body = {}){
    const url = BASE_URL + apiurl;
    const req = {
        method: 'PUT',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    }

    return await request(url, req);
}

export async function post(apiurl, body = {}){
    const url = BASE_URL + apiurl;
    const req = {
        method: 'POST',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    }

    return await request(url, req);
}

export async function del(apiurl, body = {}){
    const url = BASE_URL + apiurl;
    const req = {
        method: 'DELETE',
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
    }

    return await request(url, req);
}

async function request(url, req){
    try{
        const response = await fetch(url, req);

        const data = await response.json();
        if(!response.ok){
            console.log(`Request failed: ${response.status}`);
            return {
                success: false,
                status: response.status,
                message: data.message || "Request failed",
            };
        }

        return data;
    }
    catch(error){
        console.log(error);
        return{
            success: false,
            message: "Network or parsing error"
        }
    }
}
const BASE_URL = "https://crudcrud.com/api/1f9db38d88bc40fc8d35bdd2ca8dbee1/usuarios";

// Função genérica para requisições
async function api(url = "", method = "GET", body = null) {
    const options = {
        method,
        headers: { "Content-Type": "application/json" }
    };

    if (body) options.body = JSON.stringify(body);

    const res = await fetch(url, options);
    return res.json().catch(() => ({}));
}

export { BASE_URL, api };

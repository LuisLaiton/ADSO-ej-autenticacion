import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
    vus: 5,
    duration: "20s"

};

export default function () {

    const url = "http://localhost:3000/api/login";

    const payload = JSON.stringify({
        usuario: "usuario_prueba",
        password: "123"
    });

    const params = {
        headers: {
            "Content-Type": "application/json"
        }
    };

    const respuesta = http.post(url, payload, params);

    check(respuesta, {

        "Respuesta HTTP satisfactoria": (r) => r.status === 200,

        "Tiempo de respuesta menor a 1000 ms": (r) => r.timings.duration < 1000,

        "Respuesta contiene token": (r) => {
            try {
                return Boolean(r.json("token"));
            } catch (error) {
                return false;
            }
        }

    });

    sleep(1);
}

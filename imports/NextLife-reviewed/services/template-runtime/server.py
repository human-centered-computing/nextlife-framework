import json
import os
import socket
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


HOST = "0.0.0.0"
PORT = int(os.getenv("PORT", "8000"))
TIMEOUT = float(os.getenv("HEALTH_TIMEOUT_SECONDS", "3"))

SERVICES = {
    "nextid": {
        "name": "NextID / Keycloak",
        "kind": "application",
        "url": "http://localhost:8080",
        "check": ("http", "http://nextid:8080/realms/master/.well-known/openid-configuration"),
    },
    "nextmessage": {
        "name": "NextMessage",
        "kind": "application",
        "url": "http://localhost:8086",
        "check": ("http", "http://nextmessage-api:8000/health"),
    },
    "nextsearch": {
        "name": "OpenSearch Dashboards",
        "kind": "application",
        "url": "http://localhost:5601",
        "check": ("http", "http://nextsearch-dashboards:5601/api/status"),
    },
    "nextlog": {
        "name": "OpenSearch Dashboards",
        "kind": "application",
        "url": "http://localhost:5601",
        "check": ("http", "http://nextsearch-dashboards:5601/api/status"),
    },
    "nextflow": {
        "name": "Flowable REST API",
        "kind": "api",
        "url": "http://localhost:8095/flowable-rest/service/management/engine",
        "check": ("http", "http://nextflow:8080/flowable-rest/service/management/engine"),
    },
    "nextapproval": {
        "name": "Flowable REST API",
        "kind": "api",
        "url": "http://localhost:8095/flowable-rest/service/management/engine",
        "check": ("http", "http://nextflow:8080/flowable-rest/service/management/engine"),
    },
    "nextview": {
        "name": "Apache Superset",
        "kind": "application",
        "url": "http://localhost:8088",
        "check": ("http", "http://nextview-superset:8088/health"),
    },
    "nextdocs": {
        "name": "MinIO Console",
        "kind": "application",
        "url": "http://localhost:9001",
        "check": ("http", "http://nextdocs-minio:9000/minio/health/live"),
    },
    "nextai": {
        "name": "Ollama API",
        "kind": "api",
        "url": "http://localhost:11434/api/tags",
        "check": ("http", "http://nextai-ollama:11434/api/tags"),
    },
    "nextdata": {
        "name": "Kafka / Airflow / NiFi",
        "kind": "planned",
        "url": None,
        "check": None,
    },
    "nextdeveloper": {
        "name": "Backstage",
        "kind": "planned",
        "url": None,
        "check": None,
    },
}


def http_check(url):
    try:
        request = Request(url, headers={"Accept": "application/json,text/html"})
        with urlopen(request, timeout=TIMEOUT) as response:
            body = response.read(1200).decode("utf-8", errors="replace")
            return {
                "healthy": 200 <= response.status < 500,
                "httpStatus": response.status,
                "preview": body,
            }
    except HTTPError as error:
        return {
            "healthy": error.code < 500,
            "httpStatus": error.code,
            "preview": "",
        }
    except (URLError, TimeoutError, socket.timeout, OSError) as error:
        return {"healthy": False, "error": str(error), "preview": ""}


def module_status(module_key):
    service = SERVICES.get(module_key)
    if not service:
        return None

    result = {
        "module": module_key,
        "name": service["name"],
        "kind": service["kind"],
        "url": service["url"],
        "checkedAt": datetime.now(timezone.utc).isoformat(),
    }
    if service["kind"] == "planned":
        result.update({"status": "planned", "healthy": False})
        return result

    check_type, target = service["check"]
    check = http_check(target) if check_type == "http" else {"healthy": False}
    result.update(check)
    result["status"] = "active" if check["healthy"] else "offline"
    return result


class Handler(BaseHTTPRequestHandler):
    def send_json(self, status_code, payload):
        body = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/health":
            self.send_json(200, {"status": "ok"})
            return
        if self.path == "/api/modules":
            self.send_json(200, {
                key: module_status(key)
                for key in SERVICES
            })
            return
        if self.path.startswith("/api/modules/"):
            module_key = self.path.removeprefix("/api/modules/").split("?")[0]
            status = module_status(module_key)
            self.send_json(200 if status else 404, status or {"error": "not_found"})
            return
        self.send_json(404, {"error": "not_found"})

    def log_message(self, message, *args):
        print(f"{self.address_string()} - {message % args}", flush=True)


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Template runtime API listening on {HOST}:{PORT}", flush=True)
    server.serve_forever()

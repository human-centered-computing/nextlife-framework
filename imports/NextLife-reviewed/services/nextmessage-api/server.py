import base64
import json
import os
import socket
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


HOST = "0.0.0.0"
PORT = int(os.getenv("PORT", "8000"))
TIMEOUT = float(os.getenv("HEALTH_TIMEOUT_SECONDS", "2"))


def tcp_check(host, port):
    try:
        with socket.create_connection((host, port), timeout=TIMEOUT):
            return {"healthy": True}
    except OSError as error:
        return {"healthy": False, "error": str(error)}


def json_check(url, username=None, password=None):
    request = Request(url, headers={"Accept": "application/json"})
    if username is not None and password is not None:
        credentials = base64.b64encode(f"{username}:{password}".encode()).decode()
        request.add_header("Authorization", f"Basic {credentials}")

    try:
        with urlopen(request, timeout=TIMEOUT) as response:
            return {"healthy": True, "data": json.load(response)}
    except (HTTPError, URLError, TimeoutError, json.JSONDecodeError) as error:
        return {"healthy": False, "error": str(error), "data": {}}


def build_status():
    postgres = tcp_check(
        os.getenv("POSTGRES_HOST", "nextmessage-db"),
        int(os.getenv("POSTGRES_PORT", "5432")),
    )
    mailpit = json_check(
        os.getenv("MAILPIT_INFO_URL", "http://nextmessage-mailpit:8025/api/v1/info")
    )
    rabbitmq = json_check(
        os.getenv("RABBITMQ_OVERVIEW_URL", "http://nextmessage-rabbitmq:15672/api/overview"),
        os.getenv("RABBITMQ_USER", "nextmessage"),
        os.getenv("RABBITMQ_PASSWORD", "change_me"),
    )

    mailpit_data = mailpit.pop("data", {})
    rabbitmq_data = rabbitmq.pop("data", {})
    mailpit.update(
        {
            "name": "Mailpit",
            "messages": mailpit_data.get("Messages", 0),
            "unread": mailpit_data.get("Unread", 0),
            "smtpAccepted": mailpit_data.get("RuntimeStats", {}).get("SMTPAccepted", 0),
        }
    )
    rabbitmq.update(
        {
            "name": "RabbitMQ",
            "messages": rabbitmq_data.get("queue_totals", {}).get("messages", 0),
            "queues": rabbitmq_data.get("object_totals", {}).get("queues", 0),
            "consumers": rabbitmq_data.get("object_totals", {}).get("consumers", 0),
        }
    )
    postgres["name"] = "PostgreSQL"

    services = {
        "postgres": postgres,
        "mailpit": mailpit,
        "rabbitmq": rabbitmq,
    }
    healthy_count = sum(service["healthy"] for service in services.values())

    return {
        "status": "active" if healthy_count == len(services) else "degraded",
        "healthyServices": healthy_count,
        "totalServices": len(services),
        "checkedAt": datetime.now(timezone.utc).isoformat(),
        "services": services,
    }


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
        if self.path in ("/health", "/api/health"):
            self.send_json(200, {"status": "ok"})
            return
        if self.path == "/api/status":
            self.send_json(200, build_status())
            return
        self.send_json(404, {"error": "not_found"})

    def log_message(self, message, *args):
        print(f"{self.address_string()} - {message % args}", flush=True)


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"NextMessage runtime API listening on {HOST}:{PORT}", flush=True)
    server.serve_forever()

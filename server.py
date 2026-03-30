import http.server
import ssl
import os
import subprocess
import sys

DIR = os.path.dirname(os.path.abspath(__file__))
CERT = os.path.join(DIR, "localhost.pem")
KEY = os.path.join(DIR, "localhost-key.pem")
PORT = 8321


def ensure_certs():
    if os.path.exists(CERT) and os.path.exists(KEY):
        return
    print("Generating self-signed certificate for localhost…")
    subprocess.run(
        [
            "openssl", "req", "-x509", "-newkey", "rsa:2048",
            "-keyout", KEY, "-out", CERT,
            "-days", "365", "-nodes",
            "-subj", "/CN=localhost",
            "-addext", "subjectAltName=DNS:localhost,IP:127.0.0.1",
        ],
        check=True,
        capture_output=True,
    )
    print("Certificate created.")


def main():
    ensure_certs()
    os.chdir(DIR)

    handler = http.server.SimpleHTTPRequestHandler
    server = http.server.HTTPServer(("localhost", PORT), handler)

    ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    ctx.load_cert_chain(CERT, KEY)
    server.socket = ctx.wrap_socket(server.socket, server_side=True)

    print(f"Voice to Text running at https://localhost:{PORT}")
    print("Press Ctrl+C to stop")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
        sys.exit(0)


if __name__ == "__main__":
    main()

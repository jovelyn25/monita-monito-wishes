Monita Monito Wishes

A tiny static web app where members can add their secret/codename and holiday wish. Uses localStorage for persistence.

How to run locally

1. Open `index.html` directly in your browser, or better:

```bash
# from the project folder run a simple HTTP server (Python 3)
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes

- This is a simple static app. Data is stored in the browser's localStorage. To share a single list across multiple people, host the files on a server accessible to them and have them use the same browser profile, or replace the storage with a server-backed API (I can help add one).
- Keep entries friendly and safe.

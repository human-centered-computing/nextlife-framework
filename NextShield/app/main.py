"""NextShield API and operator UI; session state is process-local RAM only."""
from __future__ import annotations
from dataclasses import dataclass, field
import hmac
import os
import secrets
from threading import RLock
import time
from typing import Optional
from fastapi import Depends, FastAPI, Header, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field
from .engine import MaskEngine

MAX_SESSIONS = 500
MAX_TEXT = 16000
TTL = 900

@dataclass
class Session:
    key: str
    engine: MaskEngine = field(default_factory=MaskEngine)
    expires_at: float = field(default_factory=lambda: time.monotonic() + TTL)

sessions: dict[str, Session] = {}
lock = RLock()

def auth(authorization: str = Header(default='')) -> None:
    expected = os.environ.get('NEXTSHIELD_SERVICE_TOKEN', '')
    if len(expected) < 32:
        raise HTTPException(503, 'service_token_not_configured')
    token = authorization.removeprefix('Bearer ') if authorization.startswith('Bearer ') else ''
    if not hmac.compare_digest(expected, token):
        raise HTTPException(401, 'unauthorized')

def _cleanup() -> None:
    now = time.monotonic()
    for sid in [s for s, v in sessions.items() if v.expires_at < now]:
        del sessions[sid]

def session_get(sid: str, key: str) -> Session:
    with lock:
        _cleanup()
        item = sessions.get(sid)
        if not item or not hmac.compare_digest(item.key, key):
            raise HTTPException(404, 'unknown_session')
        item.expires_at = time.monotonic() + TTL
        return item

class MaskInput(BaseModel):
    text: str = Field(min_length=1, max_length=MAX_TEXT)
    manual_terms: list[str] = Field(default_factory=list, max_length=50)
    session_id: Optional[str] = None
    restore_key: Optional[str] = None

class RestoreInput(BaseModel):
    text: str = Field(max_length=48000)
    session_id: str
    restore_key: str

app = FastAPI(title='NextShield', version='0.1.0', docs_url=None, redoc_url=None, openapi_url=None)
app.mount('/static', StaticFiles(directory=os.path.join(os.path.dirname(__file__), 'static')), name='static')

@app.middleware('http')
async def privacy_headers(request, call_next):
    response = await call_next(request)
    response.headers['Cache-Control'] = 'no-store'
    response.headers['Referrer-Policy'] = 'no-referrer'
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['Content-Security-Policy'] = "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'"
    return response

@app.get('/')
def ui():
    return FileResponse(os.path.join(os.path.dirname(__file__), 'static', 'index.html'))

@app.get('/healthz')
def health():
    return {'status': 'ok'}

@app.post('/api/v1/mask', dependencies=[Depends(auth)])
def mask(payload: MaskInput):
    if any(len(x) > 250 or len(x) < 2 for x in payload.manual_terms):
        raise HTTPException(422, 'invalid_manual_term')
    with lock:
        _cleanup()
        if payload.session_id or payload.restore_key:
            if not payload.session_id or not payload.restore_key:
                raise HTTPException(422, 'session_credentials_required')
            session = session_get(payload.session_id, payload.restore_key)
            sid = payload.session_id
        else:
            if len(sessions) >= MAX_SESSIONS:
                raise HTTPException(429, 'session_capacity_reached')
            sid = secrets.token_urlsafe(24)
            session = Session(key=secrets.token_urlsafe(32))
            sessions[sid] = session
        masked, counts = session.engine.mask(payload.text, payload.manual_terms)
        return {'masked_text': masked, 'session_id': sid, 'restore_key': session.key,
                'counts': counts, 'review_required': True, 'expires_in_seconds': TTL}

@app.post('/api/v1/restore', dependencies=[Depends(auth)])
def restore(payload: RestoreInput):
    with lock:
        session = session_get(payload.session_id, payload.restore_key)
        text, count, unresolved = session.engine.restore(payload.text)
    return {'text': text, 'restored_count': count, 'unresolved_tokens': unresolved}

@app.delete('/api/v1/sessions/{sid}', dependencies=[Depends(auth)])
def delete(sid: str, x_nextshield_session_key: str = Header(default='')):
    with lock:
        session_get(sid, x_nextshield_session_key)
        del sessions[sid]
    return {'deleted': True}

import os
import unittest
from fastapi.testclient import TestClient
from app.engine import MaskEngine
from app.main import app, sessions

class EngineTests(unittest.TestCase):
    def test_mask_restore_and_repeated_value(self):
        engine = MaskEngine()
        raw = 'Ad Soyad: Ayşe Örnek\nEposta: ayse.ornek@example.com\nAyşe Örnek mail ayse.ornek@example.com'
        masked, _ = engine.mask(raw, ['Ayşe Örnek'])
        self.assertNotIn('Ayşe Örnek', masked)
        self.assertNotIn('ayse.ornek@example.com', masked)
        self.assertEqual(masked.count(engine.reverse['Ayşe Örnek']), 2)
        self.assertEqual(engine.restore(masked)[0], raw)

    def test_no_cross_session_restore(self):
        a, b = MaskEngine(), MaskEngine()
        masked, _ = a.mask('a@example.com')
        text, count, unresolved = b.restore(masked)
        self.assertEqual(count, 0)
        self.assertEqual(text, masked)
        self.assertEqual(len(unresolved), 1)

    def test_api_authorization_and_explicit_delete(self):
        os.environ['NEXTSHIELD_SERVICE_TOKEN'] = 'synthetic-0123456789-token-for-tests-abcdef'
        sessions.clear()
        client = TestClient(app)
        self.assertEqual(client.post('/api/v1/mask', json={'text':'a@example.com'}).status_code, 401)
        headers={'Authorization':'Bearer '+os.environ['NEXTSHIELD_SERVICE_TOKEN']}
        m=client.post('/api/v1/mask', headers=headers, json={'text':'a@example.com'}).json()
        self.assertNotIn('a@example.com', m['masked_text'])
        self.assertTrue(m['review_required'])
        base={'session_id':m['session_id'],'restore_key':m['restore_key']}
        restored=client.post('/api/v1/restore',headers=headers,json={**base,'text':m['masked_text']}).json()
        self.assertEqual(restored['text'],'a@example.com')
        denied=client.post('/api/v1/restore',headers=headers,json={**base,'restore_key':'wrong','text':m['masked_text']})
        self.assertEqual(denied.status_code,404)
        deleted=client.delete('/api/v1/sessions/'+m['session_id'],headers={**headers,'X-NextShield-Session-Key':m['restore_key']})
        self.assertEqual(deleted.status_code,200)
        self.assertEqual(client.post('/api/v1/restore',headers=headers,json={**base,'text':m['masked_text']}).status_code,404)

if __name__=='__main__':unittest.main()

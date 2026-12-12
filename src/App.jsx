import { useEffect, useState } from 'react';
import { Alert, Container, LinearProgress, Stack } from '@mui/material';
import { api } from './api.js';
import AuthForm from './components/AuthForm.jsx';
import DocumentList from './components/DocumentList.jsx';
import ChatForm from './components/ChatForm.jsx';
import AnswerCard from './components/AnswerCard.jsx';

export default function App() {
  const [docs, setDocs] = useState(null); 
  const [answers, setAnswers] = useState([]); 
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  const loadDocs = async () => setDocs(await api('/docs'));
  const signOut = () => { setDocs(null); setAnswers([]); };
  useEffect(() => { loadDocs().catch(() => {}); }, []); 


  const run = async action => {
    setBusy(true); setNote('');
    try { await action(); }
    catch (e) { if (e.status === 401) signOut(); setNote(e.message); }
    setBusy(false);
  };

  const authenticate = (mode, body) => run(async () => { await api('/' + mode, 'POST', body); await loadDocs(); });
  const logout = () => run(async () => { await api('/logout', 'POST'); signOut(); });
  const upload = file => run(async () => {
    const body = new FormData();
    body.append('file', file);
    const result = await api('/docs', 'POST', body);
    setAnswers([]); // older answers may come from the replaced version
    await loadDocs();
    const skipped = result.blank.length ? ` No text read from pages ${result.blank.join(', ')}.` : '';
    setNote(`${result.replaced ? 'Replaced' : 'Added'} ${file.name}.${skipped}`);
  });
  const remove = doc => run(async () => { await api('/docs/' + doc.id, 'DELETE'); setAnswers([]); await loadDocs(); });
  const ask = question => run(async () => {
    const result = await api('/chat', 'POST', { question });
    setAnswers(list => [{ question, claims: result.claims }, ...list]);
  });

  if (!docs) return <AuthForm busy={busy} note={note} onSubmit={authenticate} />;
  return (
    <Container maxWidth="lg" sx={{ py: 3, display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '18rem 1fr' } }}>
      <DocumentList docs={docs} busy={busy} onUpload={upload} onDelete={remove} onLogout={logout} />
      <Stack component="section" spacing={2}>
        <ChatForm disabled={busy || !docs.length} onAsk={ask} />
        {busy && <LinearProgress />}
        {note && <Alert severity="info">{note}</Alert>}
        {answers.map((a, i) => <AnswerCard key={answers.length - i} question={a.question} claims={a.claims} />)}
      </Stack>
    </Container>
  );
}

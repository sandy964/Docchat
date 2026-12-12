import { Alert, Button, Container, Stack, TextField, Typography } from '@mui/material';

export default function AuthForm({ busy, note, onSubmit }) {
  const handleSubmit = e => {
    e.preventDefault();
    onSubmit(e.nativeEvent.submitter.value, Object.fromEntries(new FormData(e.target)));
  };
  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Stack component="form" spacing={2} onSubmit={handleSubmit}>
        <Typography variant="h4" component="h1">Chat With Your Documents</Typography>
        <TextField name="email" type="email" label="Email" required />
        <TextField name="password" type="password" label="Password (8+ characters)" required />
        <Button type="submit" variant="contained" value="login" disabled={busy}>Log in</Button>
        <Button type="submit" variant="outlined" value="signup" disabled={busy}>Create account</Button>
        {note && <Alert severity="error">{note}</Alert>}
      </Stack>
    </Container>
  );
}

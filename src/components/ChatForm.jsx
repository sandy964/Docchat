import { Button, Stack, TextField } from '@mui/material';

export default function ChatForm({ disabled, onAsk }) {
  const handleSubmit = e => {
    e.preventDefault();
    const question = new FormData(e.target).get('q');
    e.target.reset();
    onAsk(question);
  };
  return (
    <Stack component="form" direction="row" spacing={1} onSubmit={handleSubmit}>
      <TextField name="q" label="Ask a complete question" required fullWidth />
      <Button type="submit" variant="contained" disabled={disabled}>Ask</Button>
    </Stack>
  );
}

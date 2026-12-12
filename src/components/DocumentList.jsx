import { Box, Button, List, ListItem, ListItemText, Typography } from '@mui/material';

export default function DocumentList({ docs, busy, onUpload, onDelete, onLogout }) {
  const handleFile = e => {
    const file = e.target.files[0];
    e.target.value = ''; 
    if (file) onUpload(file);
  };
  return (
    <Box component="aside">
      <Button component="label" variant="contained" fullWidth disabled={busy}>
        Upload document
        <input hidden type="file" accept=".pdf,.txt,.md" onChange={handleFile} />
      </Button>
      <Typography variant="body2" sx={{ mt: 1 }}>PDF, TXT or MD. The same file name replaces the old version.</Typography>
      <List>
        {docs.map(doc => (
          <ListItem key={doc.id} divider disableGutters>
            <ListItemText primary={doc.name} secondary={`${doc.pages} pages`} sx={{ wordBreak: 'break-all' }} />
            <Button color="error" disabled={busy} onClick={() => confirm(`Delete ${doc.name}?`) && onDelete(doc)}>Delete</Button>
          </ListItem>
        ))}
      </List>
      <Button onClick={onLogout}>Log out</Button>
    </Box>
  );
}

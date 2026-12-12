import { Alert, Box, Card, CardContent, Typography } from '@mui/material';

export default function AnswerCard({ question, claims }) {
  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h6" component="h2">{question}</Typography>
        {!claims && <Alert severity="warning">I couldn’t find an answer I can back with a source. Try naming the term or section you mean.</Alert>}
        {claims?.map((claim, i) => (
          <Box key={i} sx={{ mt: 2 }}>
            <Typography>{claim.text}</Typography>
            {claim.sources.map((source, j) => (
              <Box key={j} component="blockquote" sx={{ m: 0, mt: 1, p: 1, borderLeft: 4, borderColor: 'warning.main', bgcolor: 'action.hover', whiteSpace: 'pre-wrap' }}>
                <Typography variant="body2">{source.quote}</Typography>
                <Typography variant="caption">{source.name}, page {source.page}</Typography>
              </Box>
            ))}
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}

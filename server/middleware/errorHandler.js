export default function errorHandler(err, req, res, next) {
  console.error(err.name, err.status ?? ''); 
  const tooBig = err.code === 'LIMIT_FILE_SIZE';
  const rateLimited = err.status === 429;
  const status = tooBig ? 413 : rateLimited ? 429 : 500;
  const error = tooBig ? 'The limit is 15 MB.' : rateLimited ? 'The free model limit was reached. Wait a minute and try again.' : 'Something failed. Try again.';
  res.status(status).json({ error });
}

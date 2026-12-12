export async function api(url, method = 'GET', body) {
  const isForm = body instanceof FormData;
  const response = await fetch('/api' + url, {
    method,
    body: isForm ? body : body && JSON.stringify(body),
    headers: body && !isForm ? { 'Content-Type': 'application/json' } : {},
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw Object.assign(new Error(data.error || 'Request failed. Wait a minute and try again.'), { status: response.status });
  }
  return data;
}

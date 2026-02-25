export const metadata = {
  title: 'Examples',
  description: 'Code examples for Mosque.API: cURL, JavaScript, Python.',
};

const API_BASE = 'https://api.mosque.api';

export default function ExamplesPage() {
  return (
    <article>
      <h1>Examples</h1>
      <p>Copy-paste examples for common requests. Replace <code>{API_BASE}</code> with <code>http://localhost:3001</code> when testing locally.</p>

      <h2>List mosques (cURL)</h2>
      <pre>{`curl "${API_BASE}/api/mosques?page=1&perPage=10"`}</pre>

      <h2>List mosques (JavaScript fetch)</h2>
      <pre>{`const res = await fetch('${API_BASE}/api/mosques?page=1&perPage=10');
const { data, meta } = await res.json();
console.log(meta.total, 'mosques:', data);`}</pre>

      <h2>Search mosques (cURL)</h2>
      <pre>{`curl "${API_BASE}/api/mosques/search?q=London&country=GB"`}</pre>

      <h2>Nearby mosques (JavaScript)</h2>
      <pre>{`const lat = 51.5074, lng = -0.1278;
const res = await fetch(
  \`${API_BASE}/api/mosques/nearby?lat=\${lat}&lng=\${lng}&radius=5\`
);
const { data } = await res.json();`}</pre>

      <h2>Get one mosque and prayer times (cURL)</h2>
      <pre>{`# Get mosque details
curl "${API_BASE}/api/mosques/mosque-id-here"

# Get prayer times for that mosque
curl "${API_BASE}/api/mosques/mosque-id-here/prayer-times"
curl "${API_BASE}/api/mosques/mosque-id-here/jamaat-times"`}</pre>

      <h2>Create mosque (cURL, with auth)</h2>
      <pre>{`curl -X POST "${API_BASE}/api/mosques" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -d '{
    "name": "Central Mosque",
    "address": "123 High Street",
    "city": "London",
    "country": "GB",
    "postalCode": "SW1A 1AA"
  }'`}</pre>

      <h2>Create mosque (Python)</h2>
      <pre>{`import requests

url = "${API_BASE}/api/mosques"
headers = {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
}
payload = {
    "name": "Central Mosque",
    "address": "123 High Street",
    "city": "London",
    "country": "GB"
}
r = requests.post(url, json=payload, headers=headers)
print(r.status_code, r.json())`}</pre>

      <h2>Handle errors (JavaScript)</h2>
      <pre>{`const res = await fetch('${API_BASE}/api/mosques/not-found');
if (!res.ok) {
  const { error } = await res.json();
  console.error(error.code, error.message); // not_found, Mosque not found
  return;
}
const data = await res.json();`}</pre>

      <p><a href="/docs/try-it">Try it</a> — Run requests in the browser · <a href="/docs/reference">API Reference</a></p>
    </article>
  );
}

import http from 'k6/http';
import { sleep } from 'k6';
export let options = { vus: 10, duration: '30s' };
export default function () {
  http.post('http://localhost:3000/validate', JSON.stringify({ amount: 100, card: "1234" }),
  { headers: { "Content-Type": "application/json" }});
  sleep(1);
}

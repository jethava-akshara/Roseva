import {getStore} from "@netlify/blobs";
import {randomUUID} from "node:crypto";

const reply = (data, status = 200) => Response.json(data, {
  status, headers: {"Cache-Control": "no-store"}
});

export function createReviewHandler(getReviewStore) {
  return async function reviews(request) {
  try {
    const store = getReviewStore();
    if (request.method === "GET") {
      const {blobs} = await store.list();
      const reviews = (await Promise.all(blobs.map(({key}) => store.get(key, {type: "json"}))))
        .filter(Boolean).sort((a, b) => b.date.localeCompare(a.date));
      return reply({reviews});
    }
    if (request.method !== "POST") return reply({error: "Method not allowed"}, 405);
    const text = await request.text();
    if (text.length > 5000) return reply({error: "Review too long"}, 400);
    let input;
    try { input = JSON.parse(text); } catch { return reply({error: "Invalid review"}, 400); }
    const name = typeof input?.name === "string" ? input.name.trim() : "";
    const message = typeof input?.message === "string" ? input.message.trim() : "";
    const rating = Number(input?.rating);
    if (name.length < 2 || name.length > 60 || message.length < 10 || message.length > 1000 ||
        !Number.isInteger(rating) || rating < 1 || rating > 5)
      return reply({error: "Invalid review"}, 400);
    const review = {id: randomUUID(), name, rating, message, date: new Date().toISOString()};
    await store.setJSON(review.id, review);
    return reply({review}, 201);
  } catch {
    return reply({error: "Reviews are temporarily unavailable"}, 503);
  }
  };
}

export default createReviewHandler(() => getStore({name: "roseva-client-reviews", consistency: "strong"}));

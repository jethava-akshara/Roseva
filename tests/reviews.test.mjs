import test from "node:test";
import assert from "node:assert/strict";
import {createReviewHandler} from "../netlify/functions/reviews.mjs";

test("reviews validate, persist and list submissions", async () => {
  const data = new Map();
  const store = {
    list: async () => ({blobs: [...data.keys()].map(key => ({key}))}),
    get: async key => data.get(key),
    setJSON: async (key, value) => data.set(key, value)
  };
  const handle = createReviewHandler(() => store);
  const post = body => handle(new Request("https://example.com/reviews", {
    method: "POST", body: JSON.stringify(body)
  }));
  assert.equal((await post({name: "A", rating: 9, message: "Short"})).status, 400);
  const response = await post({name: " Anu ", rating: 5, message: "Lovely floral candle."});
  assert.equal(response.status, 201);
  const {review} = await response.json();
  assert.equal(review.name, "Anu");
  const list = await (await handle(new Request("https://example.com/reviews"))).json();
  assert.equal(list.reviews.length, 1);
  assert.equal(list.reviews[0].id, review.id);
});

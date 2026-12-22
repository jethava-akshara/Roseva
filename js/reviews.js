(() => {
  const form = document.querySelector("#review-form");
  const list = document.querySelector("#review-list");
  const status = document.querySelector("#review-status");
  const button = form.querySelector("button");
  const endpoint = "/.netlify/functions/reviews";
  const published = Array.isArray(window.PUBLISHED_REVIEWS) ? window.PUBLISHED_REVIEWS : [];
  let shared = false, latestReviews = [];
  function render(reviews) {
    latestReviews = reviews;
    list.replaceChildren();
    const entries = [...reviews, ...published];
    if (!entries.length) {
      const empty = document.createElement("p");
      empty.className = "review-status";
      empty.textContent = "No published reviews yet. Be the first to share your experience.";
      list.append(empty);
      return;
    }
    for (const review of entries) {
      const rating = Number(review.rating);
      if (!review.name || !review.message || !Number.isInteger(rating) || rating < 1 || rating > 5) continue;
      const item = document.createElement("article");
      item.className = "review-item";
      const name = document.createElement("h3");
      name.textContent = review.name;
      const stars = document.createElement("p");
      stars.className = "review-stars";
      stars.textContent = "★".repeat(rating) + "☆".repeat(5 - rating);
      stars.setAttribute("aria-label", rating + " out of 5 stars");
      const message = document.createElement("p");
      message.textContent = review.message;
      item.append(name, stars, message);
      list.append(item);
    }
  }
  function staticMode() {
    shared = false;
    render([]);
    button.textContent = "Send review on WhatsApp";
    button.disabled = false;
    status.textContent = "Your review can be sent to Roseva for publication. Published reviews appear below after approval.";
  }
  async function load() {
    if (location.protocol === "file:" || location.hostname.endsWith(".github.io")) return staticMode();
    try {
      const response = await fetch(endpoint, {headers: {Accept: "application/json"}});
      if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) return staticMode();
      const data = await response.json();
      if (!Array.isArray(data.reviews)) return staticMode();
      shared = true;
      render(data.reviews);
      button.disabled = false;
      status.textContent = "Your review will be displayed on this page after submission.";
    } catch { staticMode(); }
  }
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    const review = {name: data.name.trim(), rating: Number(data.rating), message: data.message.trim()};
    if (review.name.length < 2 || review.message.length < 10) {
      status.textContent = "Please enter a name of at least 2 characters and a review of at least 10 characters.";
      return;
    }
    if (!shared) {
      const text = "Hello Roseva! 🌸\n\nClient review\nName: " + review.name + "\nRating: " + review.rating + "/5\nReview: " + review.message;
      window.open("https://wa.me/" + window.SITE.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      status.textContent = "Please press Send in WhatsApp to share your review with Roseva.";
      return;
    }
    button.disabled = true;
    status.textContent = "Submitting your review…";
    try {
      const response = await fetch(endpoint, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(review)});
      if (!response.ok) throw new Error("Submission failed");
      const result = await response.json();
      if (!result.review) throw new Error("Invalid response");
      form.reset();
      render([result.review, ...latestReviews]);
      // Refresh when available, while keeping the confirmed submission visible.
      try {
        const latest = await fetch(endpoint, {cache: "no-store"});
        if (latest.ok) {
          const data = await latest.json();
          if (Array.isArray(data.reviews) && data.reviews.some(r => r.id === result.review.id)) render(data.reviews);
        }
      } catch {}
      status.textContent = "Thank you! Your review has been published.";
    } catch {
      status.textContent = "Your review could not be confirmed. Please refresh the page before trying again.";
    } finally { button.disabled = false; }
  });
  load();
})();

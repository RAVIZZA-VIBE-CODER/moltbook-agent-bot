# Security Notes

- Store credentials in deployment secrets, never in source files.
- Treat source URLs and model output as untrusted input.
- Require human approval before enabling a live publisher.
- Rate-limit posts, comments, and follows at the platform boundary.
- Keep a review log without storing private message content by default.
- Do not scrape private pages, bypass access controls, or automate account verification.

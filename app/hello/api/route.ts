export function GET() {
  return new Response("<div>Hello, World!</div>", {
    headers: {
      "Content-Type": "text/html",
    }
  });
}
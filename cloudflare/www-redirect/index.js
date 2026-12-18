// Permanently redirects www.versagrowthventures.in to the apex domain,
// keeping the path and query string.
export default {
  fetch(request) {
    const url = new URL(request.url)
    url.protocol = "https:"
    url.hostname = "versagrowthventures.in"
    url.port = ""
    return Response.redirect(url.toString(), 301)
  },
}

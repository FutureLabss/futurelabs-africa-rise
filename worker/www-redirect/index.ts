/** www.futurelabs.africa/* → https://futurelabs.africa/* (one URL per page for search engines). */
export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);
    url.hostname = 'futurelabs.africa';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  },
};

// Απόδοση των σελίδων σε HTML κατά το build (scripts/prerender-seo.mjs), ώστε το κείμενο να υπάρχει και χωρίς JavaScript.
import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "@/App";

export function render(url) {
  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _enc, done) { html += chunk.toString(); done(); },
      final(done) { resolve(html); done(); },
    });
    const { pipe } = renderToPipeableStream(
      <StaticRouter location={url}><AppRoutes /></StaticRouter>,
      // onAllReady: περιμένει και τις σελίδες που φορτώνονται με lazy()
      { onAllReady: () => pipe(sink), onShellError: reject, onError: reject, progressiveChunkSize: Infinity },
    );
  });
}

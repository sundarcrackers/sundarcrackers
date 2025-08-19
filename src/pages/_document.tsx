import { Html, Head, Main, NextScript } from "next/document";
import Link from "next/link";
import Script from "next/script";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body className="antialiased">
        <Link
          rel="stylesheet"
          type="text/css"
          href="https://printjs-4de6.kxcdn.com/print.min.css"
        />

        <Main />
        <NextScript />
        <Script src="print.js"></Script>
      </body>
    </Html>
  );
}

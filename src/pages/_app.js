import Head from "next/head";
import "@/styles/globals.css";
import Layout from "./layout.js";

export default function App({ Component, pageProps }) {
  console.log(pageProps.title);
  return (
    <Layout pageTitle={pageProps.title}>
      <Component {...pageProps}></Component>
    </Layout>
  );
}

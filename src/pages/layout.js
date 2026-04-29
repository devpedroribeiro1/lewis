import Head from "next/head";

export default function Layout({ children, pageTitle }) {
  return (
    <>
      <Head>
        <title>Lewis {pageTitle && "- " + pageTitle}</title>
      </Head>

      <main>{children}</main>
    </>
  );
}

import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Clone TabNews IA</title>
      </Head>
      <main style={styles.main}>
        <h1 style={styles.title}>
          Versão inicial do projeto com Inteligência Artificial
        </h1>
      </main>
    </>
  );
}

const styles = {
  main: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "0 16px",
    boxSizing: "border-box",
    textAlign: "center",
    fontFamily:
      'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    color: "#1f2328",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
    fontWeight: 600,
  },
};

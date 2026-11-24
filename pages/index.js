import Head from "next/head";
import dynamic from "next/dynamic";

// O confete é puramente decorativo: carregamos a biblioteca só no navegador,
// em um chunk separado, para não pesar no JavaScript inicial da página.
const Celebration = dynamic(() => import("../components/Celebration"), {
  ssr: false,
});

const TABNEWS_URL = "https://www.tabnews.com.br";
const CONTENTS_API_URL = `${TABNEWS_URL}/api/v1/contents?page=1&per_page=1&strategy=new`;

// Revalida a página em segundo plano (ISR) em vez de consultar a API do
// TabNews a cada requisição. Em caso de falha, tenta de novo mais cedo.
const REVALIDATE_SECONDS = 300;
const REVALIDATE_ON_ERROR_SECONDS = 30;

export async function getStaticProps() {
  let totalContents = null;

  try {
    const response = await fetch(CONTENTS_API_URL, {
      signal: AbortSignal.timeout(5000),
    });

    if (response.ok) {
      const totalRows = Number(response.headers.get("x-pagination-total-rows"));
      if (Number.isFinite(totalRows) && totalRows > 0) {
        totalContents = totalRows;
      }
    }
  } catch (error) {
    console.error("Falha ao consultar a API do TabNews:", error);
  }

  return {
    props: { totalContents },
    revalidate:
      totalContents !== null ? REVALIDATE_SECONDS : REVALIDATE_ON_ERROR_SECONDS,
  };
}

export default function Home({ totalContents }) {
  return (
    <>
      <Head>
        <title>Em Construção | Clone TabNews IA</title>
      </Head>
      <Celebration />
      <main style={styles.main}>
        <div style={styles.content}>
          <p style={styles.badge}>🚧 Em Construção</p>
          <h1 style={styles.title}>
            Estamos neste exato momento adquirindo o conhecimento necessário de
            inteligência artificial e codificação automatizada utilizando
            agentes para construir lugares na internet que tenham um impacto
            positivo nas vidas das pessoas
          </h1>
          <p style={styles.stats}>
            {totalContents !== null ? (
              <>
                O TabNews já tem{" "}
                <strong>{totalContents.toLocaleString("pt-BR")}</strong>{" "}
                conteúdos publicados.
              </>
            ) : (
              "Não foi possível obter o total de conteúdos do TabNews agora."
            )}
          </p>
          <a href={TABNEWS_URL} style={styles.link}>
            Visite o TabNews oficial →
          </a>
        </div>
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
    padding: "32px 16px",
    boxSizing: "border-box",
    textAlign: "center",
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    color: "#1f2328",
    backgroundColor: "#ffffff",
  },
  content: {
    maxWidth: "760px",
  },
  badge: {
    display: "inline-block",
    margin: "0 0 24px",
    padding: "6px 14px",
    borderRadius: "999px",
    backgroundColor: "#fff8c5",
    border: "1px solid #d4a72c",
    fontSize: "0.9rem",
    fontWeight: 600,
  },
  title: {
    margin: "0 0 32px",
    fontSize: "clamp(1.25rem, 3.5vw, 2rem)",
    fontWeight: 600,
    lineHeight: 1.4,
  },
  stats: {
    margin: "0 0 16px",
    fontSize: "1.1rem",
    color: "#59636e",
  },
  link: {
    color: "#0969da",
    fontWeight: 600,
    textDecoration: "none",
  },
};

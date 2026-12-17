import { useLocation } from "react-router-dom";
import { Seo } from "@/components/site/Seo";
import { Layout, PageHero, Button } from "@/components/nx";

export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <Layout>
      <Seo title="Pagina niet gevonden | Lead Velocity" path={pathname} noindex />
      <PageHero compact eyebrow="404" title="Deze pagina bestaat niet (meer)." intro="Misschien is de inhoud verhuisd. Begin bij de homepage of bekijk ons werk."
        actions={<><Button to="/" variant="light" arrow={false}>Naar de homepage</Button><Button to="/cases" variant="blue">Bekijk ons werk</Button></>} />
    </Layout>
  );
}

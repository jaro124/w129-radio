import * as React from "react"
import {graphql} from "gatsby";
import Layout from "../components/core/layout";
import Seo from "../components/core/seo";
import SectionOwners from "../components/section-owners";
import SectionActions from "../components/section-actions";
import SectionHistory from "../components/section-history";
import SectionStatute from "../components/section-statute";
import { Trans } from "gatsby-plugin-react-i18next";

const AboutPage = () => {
  return (
    <Layout pageTitle="About Page">
      <div className="p-4">
        <SectionOwners />
        <SectionStatute />
        <SectionActions />
        <div className="flex justify-center my-6">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800 uppercase underline decoration-orange-400 lg:text-3xl dark:text-white">
            <Trans>HistoryTitle</Trans>
          </h1>
        </div>
        </div>
        <SectionHistory />

      </div>
    </Layout>
  );
};

export default AboutPage;

export const Head = () => (
  <Seo
    title="Pentoda - radiotechnika z dawnych lat"
    description="Zapraszamy do zapoznania się z działalnością stowarzyszenia Pentoda, organizacji skupiającej pasjonatów radiofonii i historii techniki. Dowiedz się więcej o członkach stowarzyszenia, ich pasji i doświadczeniu. Poznaj historię organizacji i jej działalność na przestrzeni lat."
    keywords={["Pentoda", "Stowarzyszenie", "Eksponaty", "Odbiorniki radiowe", "Lampy"]}
    pathname="/about"
  />
);

export const query = graphql`
  query($language: String!) {
    locales: allLocale(filter: {ns: {in: ["translation", "about"]},language: {eq: $language}}) {
      edges {
        node {
          ns
          data
          language
        }
      }
    }
  }
`;

/**
 * @type {import('gatsby').GatsbyConfig}
 */
require("dotenv").config({
  path: `.env.${process.env.NODE_ENV}`,
 })
 
module.exports = {
  siteMetadata: {
    title: `Pentoda - radiotechnika z dawnych lat`,
    titleTemplate: "Pentoda - radiotechnika z dawnych lat",
    description: `Pentoda - radiotechnika z dawnych lat`,
    keywords: [`radia`, `lampy`, `czasopisma`],
    author: `w129`,
    siteUrl: "https://www.pentoda.pl", // No trailing slash allowed!
    image: "/site-image.jpg", // Path to your image you placed in the 'static' folder
    twitterUsername: "@w129",
    lang: "pl-PL",
  },
  plugins: [
    "gatsby-plugin-postcss",
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: `gatsby-plugin-google-gtag`,
      options: {
        trackingIds: [
          process.env.GA_ID, // Google Analytics / GA
        ],
        pluginConfig: {
          // Puts tracking script in the head instead of the body
          head: true,
        },
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/data`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/locales`,
        name: `locale`
      }
    },
    {
      resolve: `gatsby-plugin-react-i18next`,
      options: {
        localeJsonSourceName: `locale`,
        languages: [`pl`, `en`, 'de', `fi`],
        defaultLanguage: `pl`,
        siteUrl: `http://localhost:8000/`,
        i18nextOptions: {
          interpolation: {
            escapeValue: false 
          },
          keySeparator: false,
          nsSeparator: false
        },    
      }
    },  
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `Pentoda`,
        short_name: `Pentoda`,
        start_url: `/`,
        background_color: `#f7f0eb`,
        theme_color: `#a2466c`,
        display: `standalone`,
        icon: `src/images/pentoda-icon.png`,
      },
    },
    {
      resolve: `gatsby-plugin-offline`,
      options: {
        precachePages: [`/`, `/radio/*`, `/about`],
      },
    },
    "gatsby-plugin-mdx",
    {
      resolve: "gatsby-plugin-react-svg",
      options: {
        rule: {
          include: "/images/svg-icons/" 
        }
      }
    }
  ],
};

import React from "react"
import { StaticImage } from "gatsby-plugin-image"
import { Trans } from "gatsby-plugin-react-i18next"

const SectionOwners = () => {
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:h-1/2 lg:grid-cols-2">
        <div className="relative z-10 lg:py-8 2xl:py-16">
          <div className="relative h-64 sm:h-96 bg-red-400">
            <StaticImage
              alt="Pentoda - radiotechnika z dawnych lat"
              src="../images/pentoda-home.jpg"
              className="absolute inset-0 h-full w-full object-fill object-top"
            />
          </div>
        </div>

        <div className="relative flex items-center bg-gray-100 dark:bg-black">
          <span className="hidden lg:absolute lg:inset-y-0 lg:-start-16 lg:block lg:w-16 lg:bg-gray-100 dark:bg-black"></span>

          <div className="p-8 sm:p-16 lg:p-24">
            <h1 className="text-6xl text-gray-700 dark:text-gray-400 font-bold"><Trans>OwnersTitle</Trans></h1>
            <h2 className="text-2xl font-bold text-orange-400">
              <Trans>OwnersSubtitle</Trans>
            </h2>

            <p className="mt-6 leading-6 text-gray-500">
              <Trans>OwnersText</Trans>
            </p>


          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionOwners;

import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import { Trans } from "gatsby-plugin-react-i18next";

const SectionHistory = () => {
  return (
    <div>
        <div className="max-w-4xl bg-white dark:bg-black rounded-lg mx-auto my-8 p-16">
          
        <div class="flex flex-col items-center justify-center md:items-start md:flex-row">
          <div class="relative block w-full md:w-1/3">
            <StaticImage
              alt="Pentoda - radiotechnika z dawnych lat"
              src="../images/henryk.jpg"
            />
          </div>
          <div class="w-full md:w-2/3 md:ml-8">
            <h1 className="text-2xl font-medium text-black dark:text-gray-400 mt-8 md:mt-0 mb-2">
              <Trans>HistoryTitle1</Trans>
            </h1>
            <h2 className="font-medium text-sm text-orange-500 mb-4 uppercase tracking-wide">
              Początki XX wieku
            </h2>
            <p className="text-primary">
              <Trans>HistoryText1</Trans>
            </p>
          </div>
        </div>

        <div class="flex flex-col items-center justify-center md:items-start md:flex-row mt-8">
          <div class="relative block w-full md:w-1/3">
            <StaticImage
              alt="Pentoda - radiotechnika z dawnych lat"
              src="../images/waldemar.jpg"
            />
          </div>
          <div class="w-full md:w-2/3 md:ml-8">
            <h1 className="text-2xl font-medium text-black dark:text-gray-400 mt-8 md:mt-0 mb-2">
              <Trans>HistoryTitle2</Trans>
            </h1>
            <h2 className="font-medium text-sm text-orange-500 mb-4 uppercase tracking-wide">
              <Trans>HistorySubtitle2</Trans>
            </h2>
            <p className="text-primary">
              <Trans>HistoryText2</Trans>
          </p>
          </div>
        </div>

        <div class="flex flex-col items-center justify-center md:items-start md:flex-row mt-8">
          <div class="relative block w-full md:w-1/3">
            <StaticImage
              alt="Pentoda - radiotechnika z dawnych lat"
              src="../images/zbigniew.jpg"
            />
          </div>
          <div class="w-full md:w-2/3 md:ml-8">
            <h1 className="text-2xl font-medium text-black dark:text-gray-400 mt-8 md:mt-0 mb-2">
              <Trans>HistoryTitle3</Trans>
            </h1>
            <h2 className="font-medium text-sm text-orange-500 mb-4 uppercase tracking-wide">
              <Trans>HistorySubtitle3</Trans>
            </h2>
            <p className="text-primary">
              <Trans>HistoryText3</Trans>
          </p>
          </div>
        </div>

        <div class="flex flex-col items-center justify-center md:items-start md:flex-row mt-8">
          <div class="relative block w-full md:w-1/3">
            <StaticImage
              alt="Pentoda - radiotechnika z dawnych lat"
              src="../images/pawel.jpg"
            />
          </div>
          <div class="w-full md:w-2/3 md:ml-8">
            <h1 className="text-2xl font-medium text-black dark:text-gray-400 mt-8 md:mt-0 mb-2">
              <Trans>HistoryTitle4</Trans>
            </h1>
            <h2 className="font-medium text-sm text-orange-500 mb-4 uppercase tracking-wide">
              <Trans>HistorySubtitle4</Trans>
            </h2>
            <p className="text-primary">
          <Trans>HistoryText4</Trans>
          </p>
          </div>
        </div>
        </div>
    </div>
  );
};

export default SectionHistory;

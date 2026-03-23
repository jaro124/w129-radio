import React from "react";
import { Trans } from "gatsby-plugin-react-i18next";

const SectionStatute = () => {
  return (
    <div>
      <div className="flex justify-center my-6">
        <div>
          <h1 className="text-3xl font-semibold text-gray-800 uppercase underline decoration-orange-400 lg:text-3xl dark:text-white">
            <Trans>StatuteTitle</Trans>
          </h1>
        </div>
      </div>
      <div className="max-w-4xl bg-white dark:bg-black rounded-lg mx-auto my-8 p-16">
        <div class="flex flex-col items-center justify-center">
          <div>
            <p>
              <Trans>StatuteText</Trans>
            </p>
          </div>
          <div className="mt-4">
            <a
              href="/regulamin-stowarzyszenia-pentoda.pdf"
              className="no-underline font-medium text-black dark:text-gray-400 border-b-2 border-transparent hover:border-orange-400"
              download
            >
              <Trans>StatuteLink</Trans> (PDF)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionStatute;

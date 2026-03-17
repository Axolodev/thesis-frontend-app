import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config({ path: '.env.local' });
const API_KEY = process.env.TOLGEE_API_KEY;
if (!API_KEY) {
  throw new Error('TOLGEE_API_KEY is not defined in .env.local');
}

const PROJECT_ID = process.env.TOLGEE_PROJECT_ID;
if (!PROJECT_ID) {
  throw new Error('TOLGEE_PROJECT_ID is not defined in .env.local');
}

const exportingRoute = '../src/i18n/content/';
const availableLanguages = ['en', 'de'];
const myHeaders = new Headers();
myHeaders.append('Accept', 'application/json');
myHeaders.append('X-API-Key', API_KEY);

const requestOptions: RequestInit = {
  method: 'GET',
  headers: myHeaders,
  redirect: 'follow',
};

async function fetchTranslations(lang: string, namespaces: string[]) {
  console.log(`Fetching translations for language: ${lang}`);

  try {
    const promises = namespaces.map(async (namespace) => {
      const response = await fetch(
        `https://app.tolgee.io/v2/projects/${PROJECT_ID}/export?languages=${lang}&format=JSON&filterState=TRANSLATED,REVIEWED&zip=false&supportArrays=false&filterNamespace=${namespace}`,
        requestOptions,
      );
      if (!response.ok) {
        console.error(
          `Failed to fetch translations for language ${lang} and namespace ${namespace}:`,
          response.statusText,
        );
        return;
      }

      const textResponse = await response.text();

      let fileToWrite = path.join(__dirname, exportingRoute, `${lang}.json`);

      if (namespace !== 'default') {
        fileToWrite = path.join(
          __dirname,
          exportingRoute,
          `${namespace}.${lang}.json`,
        );
      }

      fs.writeFileSync(fileToWrite, textResponse);
      console.log(
        `Translations for ${lang} with namespace ${namespace} written to ${fileToWrite}`,
      );
    });
    await Promise.all(promises);
  } catch (error) {
    console.error(`Error fetching translations for language ${lang}:`, error);
  }
}

(async () => {
  const namespaces = ['default', 'errors'];

  await Promise.all(
    availableLanguages.map((lang) => fetchTranslations(lang, namespaces)),
  );

  console.log('All translations fetched successfully.');
})();

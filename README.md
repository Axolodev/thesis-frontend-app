Patch is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Installation

We use npm as our package manager. To install the project, you can use

```bash
npm install
```

then use either

```bash
npm run dev
```

to run the frontend, or

```bash
npm run storybook
```

to check our components built with [Storybook](https://storybook.js.org/).

## Testing

You can use the following command to run the tests:

```bash
npm run test
```

## Translation Services

This project uses Tolgee as its main translation service. To download the translated content automatically from our hosted service, use

```bash
npm run get-translations
```

This will run the script within `/utils/getTranslations.ts` and download the latest version of all the translation strings in the platform.
For more information on how this works, you can check [Tolgee's exporting endpoint docs](https://docs.tolgee.io/api/export-data). Please note that only strings marked as either `REVIEWED` or `TRANSLATED` will be downloaded.

Additionally, you need to make sure that both `TOLGEE_API_KEY` and `TOLGEE_PROJECT_ID` are configured within your environment file. Otherwise, running this script will fail. If you need access to these, please ask the frontend lead (Roberto).

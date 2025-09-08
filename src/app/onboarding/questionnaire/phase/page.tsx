'use server';

import { QuestionnaireQuestionsTemplate } from '@/components/Onboarding/Questionnaire';
import selectionQuestionOptions from '@/lib/testContent/selectionQuestionOptions';
import sleep from '@/lib/testing/sleep';

async function getData() {
  await sleep(3000);
  return {
    questions: [selectionQuestionOptions],
  };
}

const Page = async () => {
  const data = await getData();
  return <QuestionnaireQuestionsTemplate questions={data.questions} />;
};

export default Page;

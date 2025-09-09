import {
  ChartColumnBig,
  ClipboardList,
  Handshake,
  Info,
  Package,
  ReceiptText,
} from 'lucide-react';

import { Phase } from '@/components/Onboarding/Questionnaire/Phases/PhasesGrid';

const phases: Phase[] = [
  {
    title: 'planning.title',
    description: 'planning.description',
    Icon: Package,
  },
  {
    title: 'information.title',
    description: 'information.description',
    Icon: Info,
  },
  {
    title: 'execution.title',
    description: 'execution.description',
    Icon: ClipboardList,
  },
  {
    title: 'controlling.title',
    description: 'controlling.description',
    Icon: ChartColumnBig,
  },
  {
    title: 'billing.title',
    description: 'billing.description',
    Icon: ReceiptText,
  },
  {
    title: 'aftercare.title',
    description: 'aftercare.description',
    Icon: Handshake,
  },
];

export default phases;

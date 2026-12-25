import { notFound, redirect } from 'next/navigation';

import { PronunciationLevelClient } from '@/components/words/PronunciationLevelClient';
import { PRONUNCIATION_LEVELS } from '@/data/words/pronounce/pronunciation';
import { isPremium } from '@/lib/isPremium';

interface PageProps {
  params: {
    levelId: string;
  };
}

export default async function PronunciationLevelPage({ params }: PageProps) {
  const exists = PRONUNCIATION_LEVELS.some((level) => level.id === params.levelId);
  if (!exists) {
    notFound();
  }

  const levelNumber = parseInt(params.levelId.replace('level-', ''), 10);
  if (levelNumber >= 6 && !(await isPremium())) {
    redirect('/store');
  }

  return <PronunciationLevelClient levelId={params.levelId} />;
}

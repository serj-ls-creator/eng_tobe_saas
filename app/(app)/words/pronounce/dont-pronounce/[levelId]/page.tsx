import { notFound, redirect } from 'next/navigation';

import { DontPronounceLevelClient } from '@/components/words/DontPronounceLevelClient';
import { SILENT_WORD_LEVELS } from '@/data/words/pronounce/silent_words';
import { isPremium } from '@/lib/isPremium';

interface PageProps {
  params: {
    levelId: string;
  };
}

export default async function DontPronounceLevelPage({ params }: PageProps) {

  const exists = SILENT_WORD_LEVELS.some((level) => level.id === params.levelId);
  if (!exists) {
    notFound();
  }

  const levelNumber = parseInt(params.levelId.replace('level-', ''), 10);
  if (levelNumber >= 6 && !(await isPremium())) {
    redirect('/store');
  }

  return <DontPronounceLevelClient levelId={params.levelId} />;
}

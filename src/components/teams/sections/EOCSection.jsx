import React from 'react';
import { ChapterWrapper } from './ChapterWrapper';
import { MemberGrid } from '../ui/MemberGrid';
import teamsData from '../data/teams.json';

export function EOCSection() {
  const { eoc } = teamsData;

  return (
    <ChapterWrapper
      chapter={eoc.chapter}
      title={eoc.title}
      subtitle={eoc.subtitle}
      texture={eoc.texture}
      kanji="外"
      variant="eoc"
    >
      <MemberGrid members={eoc.members} domainId={eoc.id} />
    </ChapterWrapper>
  );
}


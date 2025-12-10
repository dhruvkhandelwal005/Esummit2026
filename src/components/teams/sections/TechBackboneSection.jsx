import React from 'react';
import { ChapterWrapper } from './ChapterWrapper';
import { MemberGrid } from '../ui/MemberGrid';
import teamsData from '../data/teams.json';

export function TechBackboneSection() {
  const { techBackbone } = teamsData;

  return (
    <ChapterWrapper
      chapter={techBackbone.chapter}
      title={techBackbone.title}
      subtitle={techBackbone.subtitle}
      texture={techBackbone.texture}
      kanji="網"
      variant="tech"
    >
      <MemberGrid members={techBackbone.members} domainId={techBackbone.id} />
    </ChapterWrapper>
  );
}


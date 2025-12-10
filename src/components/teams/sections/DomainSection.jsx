import React from 'react';
import { ChapterWrapper } from './ChapterWrapper';
import { MemberGrid } from '../ui/MemberGrid';

export function DomainSection({ domain }) {
  const kanjiMap = {
    multimedia: "視",
    marketing: "市",
    content_anchoring: "創",
    hospitality: "迎",
    digital_outreach: "数",
    public_relations: "公",
    logistics: "運"
  };

  return (
    <ChapterWrapper
      chapter={domain.chapter}
      title={domain.title}
      subtitle={domain.subtitle}
      texture={domain.texture}
      kanji={kanjiMap[domain.id]}
      variant="domain"
    >
      <MemberGrid members={domain.members} domainId={domain.id} />
    </ChapterWrapper>
  );
}


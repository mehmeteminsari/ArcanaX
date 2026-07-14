import React from 'react';
import SharedSectionCards from '@/components/SectionCards/SectionCards';
import {getStyles} from '../styles';

interface SectionType {
  name: string;
  content: React.ReactNode;
}

interface SectionCardsProps {
  sections: SectionType[]; // Bölüm verisi dizisi
  visibleIndex: number; // Görüntülenen bölümün indeksi
}

const SectionCards: React.FC<SectionCardsProps> = ({
  sections,
  visibleIndex,
}) => {
  const styles = getStyles();

  return (
    <SharedSectionCards
      sections={sections}
      visibleIndex={visibleIndex}
      contentStyle={styles.collapsibleMenuContent}
    />
  );
};

export default SectionCards;

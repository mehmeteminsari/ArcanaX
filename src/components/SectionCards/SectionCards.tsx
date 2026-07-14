import React, {useCallback} from 'react';
import {FlatList, ListRenderItemInfo, View, ViewStyle} from 'react-native';

interface SectionType {
  name: string;
  content: React.ReactNode;
}

export interface SectionCardsProps {
  sections: SectionType[]; // Bölüm verisi dizisi
  visibleIndex: number; // Görüntülenen bölümün indeksi
  contentStyle: ViewStyle;
}

const SectionCards: React.FC<SectionCardsProps> = ({
  sections,
  visibleIndex,
  contentStyle,
}) => {
  const renderItem = useCallback(
    ({item, index}: ListRenderItemInfo<SectionType>) => (
      <View style={contentStyle}>
        {visibleIndex === index && <>{item.content}</>}
      </View>
    ),
    [visibleIndex, contentStyle],
  );

  return (
    <FlatList
      renderItem={renderItem}
      data={sections}
      extraData={visibleIndex}
    />
  );
};

export default SectionCards;

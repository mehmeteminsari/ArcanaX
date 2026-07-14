import {COLORS} from '@/styles/theme';
import React, {useCallback} from 'react';
import {Pressable, TextStyle, View, ViewStyle} from 'react-native';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';

interface TableOfContentsElementProps {
  item: string;
  index: number;
  visibleIndex: number;
  toggleSection: (index: number) => void;
  itemStyle: ViewStyle;
  itemTextStyle: TextStyle;
}

const TableOfContentsElement = React.memo<TableOfContentsElementProps>(
  ({item, index, visibleIndex, toggleSection, itemStyle, itemTextStyle}) => {
    const style = useAnimatedStyle(() => ({
      color: visibleIndex === index ? COLORS.gold : COLORS.cream,
    }));

    return (
      <Pressable onPress={() => toggleSection(index)} style={itemStyle}>
        <Animated.Text style={[style, itemTextStyle]}>{item}</Animated.Text>
      </Pressable>
    );
  },
);

export interface TableOfContentsProps {
  data: string[];
  visibleIndex: number;
  toggleSection: (index: number) => void;
  containerStyle: ViewStyle;
  itemStyle: ViewStyle;
  itemTextStyle: TextStyle;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({
  data,
  visibleIndex,
  toggleSection,
  containerStyle,
  itemStyle,
  itemTextStyle,
}) => {
  const renderItem = useCallback(
    ({item, index}: {item: string; index: number}) => (
      <TableOfContentsElement
        item={item}
        visibleIndex={visibleIndex}
        index={index}
        toggleSection={toggleSection}
        itemStyle={itemStyle}
        itemTextStyle={itemTextStyle}
      />
    ),
    [visibleIndex, toggleSection, itemStyle, itemTextStyle],
  );

  const keyExtractor = useCallback(
    (item: string, index: number) => `${index}-${item}`,
    [],
  );

  return (
    <View>
      <Animated.FlatList
        horizontal
        contentContainerStyle={containerStyle}
        showsHorizontalScrollIndicator={false}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        data={data}
      />
    </View>
  );
};

export default TableOfContents;

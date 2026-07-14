import React, {useEffect} from 'react';
import {Image, Pressable, StyleSheet, View} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import {Typography} from '@/components';
import {COLORS} from '@/styles/theme';
import i18n from '@/i18n';
import {TarotIntroCard} from '../data';
import GlassCanvas from './GlassCanvas';

const back = require('../../../../assets/card/back.webp');

const CARD_WIDTH = 240;
const CARD_HEIGHT = 380;

interface CardFlipProps {
  card: TarotIntroCard;
  localeValue: string;
  onFlipped: () => void;
}

const CardFlip: React.FC<CardFlipProps> = ({card, localeValue, onFlipped}) => {
  const isFlipped = useSharedValue(0);
  const contentOpacity = useSharedValue(0);
  const contentTranslateY = useSharedValue(16);

  const flip = () => {
    if (isFlipped.value > 0) {
      return;
    }
    isFlipped.value = withTiming(
      1,
      {duration: 900, easing: Easing.out(Easing.exp)},
      finished => {
        if (finished) {
          contentOpacity.value = withDelay(
            120,
            withTiming(1, {duration: 500}, done => {
              if (done) {
                runOnJS(onFlipped)();
              }
            }),
          );
          contentTranslateY.value = withDelay(
            120,
            withTiming(0, {duration: 500}),
          );
        }
      },
    );
  };

  useEffect(() => {
    const timeout = setTimeout(flip, 1400);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const backStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(isFlipped.value, [0, 1], [0, 180]);
    return {
      opacity: interpolate(isFlipped.value, [0, 0.5, 0.5001], [1, 1, 0]),
      transform: [{perspective: 1200}, {rotateY: `${rotateY}deg`}],
    };
  });

  const frontStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(isFlipped.value, [0, 1], [-180, 0]);
    return {
      opacity: interpolate(isFlipped.value, [0, 0.4999, 0.5], [0, 0, 1]),
      transform: [{perspective: 1200}, {rotateY: `${rotateY}deg`}],
    };
  });

  const hintStyle = useAnimatedStyle(() => ({
    opacity: interpolate(isFlipped.value, [0, 0.2], [1, 0]),
  }));

  const contentStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{translateY: contentTranslateY.value}],
  }));

  return (
    <Pressable onPress={flip} style={styles.wrapper}>
      <Animated.View style={[styles.face, backStyle]}>
        <View style={styles.canvasLayer}>
          <GlassCanvas width={CARD_WIDTH} height={CARD_HEIGHT} />
        </View>
        <Image source={back} style={styles.backImage} resizeMode="cover" />
        <Animated.View style={[styles.hint, hintStyle]}>
          <Typography size="small" style={styles.hintText}>
            {i18n.t('TAROT_INTRO.TAP_HINT', {locale: localeValue})}
          </Typography>
        </Animated.View>
      </Animated.View>

      <Animated.View style={[styles.face, frontStyle]}>
        <View style={styles.canvasLayer}>
          <GlassCanvas width={CARD_WIDTH} height={CARD_HEIGHT} />
        </View>
        <Animated.View style={[styles.content, contentStyle]}>
          <View style={styles.keywordBadge}>
            <Typography size="small" style={styles.keywordText}>
              {card.keyword}
            </Typography>
          </View>
          <Typography size="heading" weight="bold" style={styles.cardName}>
            {card.name}
          </Typography>
          <Typography
            size="small"
            weight="NotoSerifCondensedItalic"
            style={styles.cardEngName}>
            {card.engName}
          </Typography>
          <Typography size="regular" style={styles.cardMeaning}>
            {card.meaning}
          </Typography>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  },
  face: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 28,
    overflow: 'hidden',
    backfaceVisibility: 'hidden',
  },
  canvasLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  backImage: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 28,
    opacity: 0.85,
  },
  hint: {
    position: 'absolute',
    bottom: 18,
    alignSelf: 'center',
  },
  hintText: {
    color: COLORS.cream,
    opacity: 0.85,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    gap: 10,
  },
  keywordBadge: {
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.5)',
    borderRadius: 50,
    paddingHorizontal: 14,
    paddingVertical: 4,
    marginBottom: 4,
  },
  keywordText: {
    color: COLORS.gold,
  },
  cardName: {
    color: COLORS.cream,
    textAlign: 'center',
  },
  cardEngName: {
    color: COLORS.silverGray,
    marginBottom: 6,
  },
  cardMeaning: {
    color: COLORS.cream,
    textAlign: 'center',
    opacity: 0.9,
  },
});

export default CardFlip;

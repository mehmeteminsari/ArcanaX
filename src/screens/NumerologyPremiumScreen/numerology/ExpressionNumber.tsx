import React, {useEffect, useRef, useState} from 'react';
import {View, Pressable, ActivityIndicator, Image} from 'react-native';
import Animated, {
  Easing,
  runOnUI,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import {useAccordion} from '@/hooks/useAccordion';
import {useRefsContext} from '@/context';

import {getStyles} from '../styles';
import {useNumerologyPremiumContext} from '../NumerologyPremiumContext';
import {getImageForNumber} from '@/utils/getImageForNumber';
import {AxiosResponse} from 'axios';
import {apiService} from '@/services/APIService';
import {logger} from '@/utils/logger';
import Markdown from 'react-native-markdown-display';
import {markdownParser} from '@/utils/markdown';
import {COLORS, SIZES} from '@/styles/theme';
import {Typography} from '@/components';
import i18n from '@/i18n';
import {useAppSelector} from '@/hooks';
import {NumerologyDetail} from '@/types/navigation/navigation';

const arrow = require('../../../../assets/icon/downArrow.png');
const markdownStyles = {
  body: {color: COLORS.cream, fontSize: SIZES.body2, fontFamily: 'NotoSerif-Regular'},
  strong: {color: COLORS.gold},
};
const ExpressionNumber = ({numerologyDetail}: {numerologyDetail: NumerologyDetail}) => {
  const styles = getStyles();
  const {localeValue} = useAppSelector(state => state.settings);
  const {setHeight, animatedheightStyle, animatedref, handleLayout, isOpened} =
    useAccordion();
  const {expressionNumber, setExpressionNumber} = useNumerologyPremiumContext();
  const itemRefs = useRef<View>(null);
  const {lifePathAccordionScrollViewRef} = useRefsContext();
  const rotation = useSharedValue(0);
  const [loading, setLoading] = useState(false);

  const [image, setImage] = useState(undefined);

  useEffect(() => {
    const getExpressionNumber = async () => {
      try {
        setLoading(true);
        const response: AxiosResponse<{message: string; id: string}> =
          await apiService.post('numerology/expressionNumber', {
            name: numerologyDetail.name,
            expressionNumber: String(numerologyDetail.expression),
          });
        setExpressionNumber({
          message: response.data.message,
          id: response.data.id,
        });
      } catch (error) {
        logger.error('getExpressionNumber error', error);
      } finally {
        setLoading(false);
      }
    };
    getExpressionNumber();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (numerologyDetail) {
      const uri = getImageForNumber(numerologyDetail.expression);
      setImage(uri);
    }
  }, [numerologyDetail]);

  const animatedRotateStyle = useAnimatedStyle(() => ({
    transform: [{rotate: `${rotation.value}deg`}],
  }));

  const handlePress = async () => {
    runOnUI(setHeight)();
    rotation.value = withTiming(isOpened.value ? 0 : 180, {
      duration: 200,
      easing: Easing.ease,
    });

    if (!isOpened.value) {
      itemRefs.current?.measure((height: number, pageY: number) => {
        lifePathAccordionScrollViewRef.current?.scrollTo({
          y: pageY,
          animated: true,
        });
      });
    }
  };

  return (
    <View style={styles.card} ref={itemRefs}>
      <Pressable onPress={handlePress} disabled={loading}>
        <View style={styles.cardButton}>
          <View style={[styles.textContainer]}>
            {loading ? (
              <ActivityIndicator size={'small'} />
            ) : (
              <Animated.Image
                source={arrow}
                style={[styles.textContainerIcon, animatedRotateStyle]}
              />
            )}
            <Typography
              size="large"
              weight="NotoSerifCondensedBoldItalic"
              style={styles.title}>
              {i18n.t('NUMEROLOGY_TYPE.1.LABEL', {locale: localeValue})}
            </Typography>
          </View>
          <View style={styles.imageContainer}>
            <Image source={image} resizeMode={'cover'} style={styles.image} />
          </View>
        </View>
      </Pressable>

      <Animated.View style={animatedheightStyle}>
        <View style={styles.accordionWrapper}>
          <View onLayout={handleLayout} ref={animatedref} collapsable={false}>
            <Markdown
              markdownit={markdownParser}
              //rules={rules}
              style={markdownStyles}>
              {expressionNumber.message}
            </Markdown>
          </View>
        </View>
      </Animated.View>
    </View>
  );
};

export default ExpressionNumber;

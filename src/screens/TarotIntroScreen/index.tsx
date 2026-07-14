import React, {useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
import Animated, {FadeIn, FadeInDown} from 'react-native-reanimated';

import {Button, Typography} from '@/components';
import {COLORS} from '@/styles/theme';
import {useAppDispatch, useAppSelector} from '@/hooks';
import {setTarotIntroSeen} from '@/store/settings/settingsSlice';
import i18n from '@/i18n';

import CardFlip from './components/CardFlip';
import FortuneChat from './components/FortuneChat';
import {ChatAnswers, TOPIC_OPTIONS} from './chatScript';
import {TAROT_INTRO_CARDS} from './data';
import {getStyles} from './styles';

const backgroundImage = require('../../../assets/background/tarotspread5.webp');

const pickRandomCard = () =>
  TAROT_INTRO_CARDS[Math.floor(Math.random() * TAROT_INTRO_CARDS.length)];

type Phase = 'chat' | 'reveal';

const TarotIntroScreen = () => {
  const styles = getStyles();
  const dispatch = useAppDispatch();
  const {localeValue} = useAppSelector(state => state.settings);
  const [card] = useState(pickRandomCard);
  const [phase, setPhase] = useState<Phase>('chat');
  const [answers, setAnswers] = useState<ChatAnswers | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleChatComplete = (result: ChatAnswers) => {
    setAnswers(result);
    setPhase('reveal');
  };

  const handleContinue = () => {
    dispatch(setTarotIntroSeen());
  };

  const topicLabel = answers
    ? i18n.t(
        TOPIC_OPTIONS.find(option => option.value === answers.topic)?.labelKey ??
          'TAROT_INTRO.CHAT.TOPIC_GENERAL',
        {locale: localeValue},
      )
    : '';

  return (
    <View style={styles.container}>
      <Image
        source={backgroundImage}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(11,9,10,0.55)', 'rgba(11,9,10,0.85)', COLORS.black]}
        style={StyleSheet.absoluteFillObject}
      />

      <SafeAreaView style={styles.content}>
        {phase === 'chat' && (
          <Animated.View entering={FadeIn.duration(500)} style={styles.chatWrapper}>
            <FortuneChat localeValue={localeValue} onComplete={handleChatComplete} />
          </Animated.View>
        )}

        {phase === 'reveal' && answers && (
          <>
            <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
              <Typography size="heading" weight="bold" style={styles.title}>
                {i18n.t('TAROT_INTRO.TITLE', {locale: localeValue})}
              </Typography>
              <Typography size="regular" style={styles.subtitle}>
                {i18n.t('TAROT_INTRO.REVEAL_INTRO', {
                  locale: localeValue,
                  name: answers.name,
                  topic: topicLabel,
                })}
              </Typography>
            </Animated.View>

            <View style={styles.cardArea}>
              <CardFlip card={card} localeValue={localeValue} onFlipped={() => setRevealed(true)} />
            </View>

            <View style={styles.footer}>
              {revealed && (
                <Animated.View entering={FadeInDown.duration(500)}>
                  <Button
                    text={i18n.t('TAROT_INTRO.BUTTON', {locale: localeValue})}
                    handlePress={handleContinue}
                    variant="primary"
                  />
                </Animated.View>
              )}
            </View>
          </>
        )}
      </SafeAreaView>
    </View>
  );
};

export default TarotIntroScreen;

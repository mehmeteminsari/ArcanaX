import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import {Typography} from '@/components';
import {COLORS} from '@/styles/theme';
import i18n from '@/i18n';

import {CHAT_SCRIPT, ChatAnswers, ChatStep} from '../chatScript';
import GlassCanvas from './GlassCanvas';

const sleep = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms));

interface Bubble {
  id: string;
  from: 'bot' | 'user';
  text: string;
}

interface FortuneChatProps {
  localeValue: string;
  onComplete: (answers: ChatAnswers) => void;
}

const Dot: React.FC<{delay: number}> = ({delay}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, {duration: 400}),
          withTiming(0, {duration: 400}),
        ),
        -1,
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dotStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + progress.value * 0.65,
    transform: [{translateY: -3 * progress.value}],
  }));

  return <Animated.View style={[styles.typingDot, dotStyle]} />;
};

const TypingDots = () => (
  <View style={styles.typingRow}>
    <Dot delay={0} />
    <Dot delay={120} />
    <Dot delay={240} />
  </View>
);

const FortuneChat: React.FC<FortuneChatProps> = ({localeValue, onComplete}) => {
  const [history, setHistory] = useState<Bubble[]>([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [showTyping, setShowTyping] = useState(false);
  const [typingText, setTypingText] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [numberInput, setNumberInput] = useState('');

  const answersRef = useRef<ChatAnswers>({
    name: '',
    topic: '',
    number: '',
    color: '',
    feeling: '',
  });
  const cancelledRef = useRef(false);
  const scrollRef = useRef<ScrollView>(null);

  const currentStep: ChatStep | undefined = CHAT_SCRIPT[stepIndex];

  useEffect(() => {
    cancelledRef.current = false;
    return () => {
      cancelledRef.current = true;
    };
  }, []);

  useEffect(() => {
    const step = CHAT_SCRIPT[stepIndex];

    if (!step) {
      onComplete(answersRef.current);
      return;
    }

    let interval: ReturnType<typeof setInterval> | null = null;

    const run = async () => {
      setShowTyping(true);
      await sleep(500 + Math.random() * 600);
      if (cancelledRef.current) {
        return;
      }
      setShowTyping(false);

      const fullText = i18n.t(step.key, {locale: localeValue});
      setTypingText('');
      await new Promise<void>(resolve => {
        let revealed = 0;
        interval = setInterval(() => {
          revealed += 2;
          if (revealed >= fullText.length) {
            setTypingText(fullText);
            if (interval) {
              clearInterval(interval);
            }
            resolve();
          } else {
            setTypingText(fullText.slice(0, revealed));
          }
        }, 22);
      });

      if (cancelledRef.current) {
        return;
      }

      setHistory(prev => [...prev, {id: step.id, from: 'bot', text: fullText}]);
      setTypingText(null);

      if (step.type === 'message') {
        await sleep(450);
        if (!cancelledRef.current) {
          setStepIndex(i => i + 1);
        }
      }
    };

    run();

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, localeValue]);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({animated: true});
  }, [history, typingText, showTyping]);

  const pushUserBubble = (text: string) => {
    setHistory(prev => [...prev, {id: `${currentStep?.id}-answer`, from: 'user', text}]);
  };

  const handleSubmitName = () => {
    const value = nameInput.trim();
    if (!value) {
      return;
    }
    answersRef.current.name = value;
    pushUserBubble(value);
    setNameInput('');
    Keyboard.dismiss();
    setStepIndex(i => i + 1);
  };

  const handleSubmitNumber = () => {
    const value = numberInput.trim();
    if (!value) {
      return;
    }
    answersRef.current.number = value;
    pushUserBubble(value);
    setNumberInput('');
    Keyboard.dismiss();
    setStepIndex(i => i + 1);
  };

  const handleChoice = (field: 'topic' | 'feeling', value: string, label: string) => {
    answersRef.current[field] = value;
    pushUserBubble(label);
    setStepIndex(i => i + 1);
  };

  const handleColor = (value: string, label: string) => {
    answersRef.current.color = value;
    pushUserBubble(label);
    setStepIndex(i => i + 1);
  };

  const composer = useMemo(() => {
    if (showTyping || typingText !== null || !currentStep) {
      return null;
    }

    if (currentStep.type === 'name-input') {
      return (
        <Animated.View entering={FadeInDown.duration(350)} style={styles.textComposer}>
          <TextInput
            value={nameInput}
            onChangeText={setNameInput}
            placeholder={i18n.t('TAROT_INTRO.CHAT.NAME_PLACEHOLDER', {locale: localeValue})}
            placeholderTextColor="rgba(245,245,220,0.5)"
            style={styles.textInput}
            returnKeyType="send"
            onSubmitEditing={handleSubmitName}
          />
          <Pressable style={styles.sendButton} onPress={handleSubmitName}>
            <Typography size="regular" style={styles.sendButtonText}>
              →
            </Typography>
          </Pressable>
        </Animated.View>
      );
    }

    if (currentStep.type === 'number-input') {
      return (
        <Animated.View entering={FadeInDown.duration(350)} style={styles.textComposer}>
          <TextInput
            value={numberInput}
            onChangeText={setNumberInput}
            placeholder={i18n.t('TAROT_INTRO.CHAT.NUMBER_PLACEHOLDER', {locale: localeValue})}
            placeholderTextColor="rgba(245,245,220,0.5)"
            style={styles.textInput}
            keyboardType="number-pad"
            returnKeyType="send"
            onSubmitEditing={handleSubmitNumber}
          />
          <Pressable style={styles.sendButton} onPress={handleSubmitNumber}>
            <Typography size="regular" style={styles.sendButtonText}>
              →
            </Typography>
          </Pressable>
        </Animated.View>
      );
    }

    if (currentStep.type === 'choice') {
      return (
        <Animated.View entering={FadeInDown.duration(350)} style={styles.chipRow}>
          {currentStep.options.map(option => {
            const label = i18n.t(option.labelKey, {locale: localeValue});
            return (
              <Pressable
                key={option.value}
                style={styles.chip}
                onPress={() =>
                  handleChoice(currentStep.field, option.value, `${option.emoji} ${label}`)
                }>
                <Typography size="regular" style={styles.chipText}>
                  {option.emoji} {label}
                </Typography>
              </Pressable>
            );
          })}
        </Animated.View>
      );
    }

    if (currentStep.type === 'color-choice') {
      return (
        <Animated.View entering={FadeInDown.duration(350)} style={styles.chipRow}>
          {currentStep.options.map(option => {
            const label = i18n.t(option.labelKey, {locale: localeValue});
            return (
              <Pressable
                key={option.value}
                style={styles.colorSwatchWrapper}
                onPress={() => handleColor(option.value, label)}>
                <View style={[styles.colorSwatch, {backgroundColor: option.hex}]} />
                <Typography size="small" style={styles.colorLabel}>
                  {label}
                </Typography>
              </Pressable>
            );
          })}
        </Animated.View>
      );
    }

    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, showTyping, typingText, nameInput, numberInput, localeValue]);

  return (
    <KeyboardAvoidingView
      style={styles.wrapper}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.canvasLayer}>
        <GlassCanvas width={340} height={460} borderRadius={26} />
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.messages}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}>
        {history.map(bubble => (
          <Animated.View
            key={bubble.id}
            entering={FadeIn.duration(250)}
            style={[
              styles.bubble,
              bubble.from === 'bot' ? styles.botBubble : styles.userBubble,
            ]}>
            <Typography
              size="regular"
              style={bubble.from === 'bot' ? styles.botText : styles.userText}>
              {bubble.text}
            </Typography>
          </Animated.View>
        ))}

        {showTyping && (
          <View style={[styles.bubble, styles.botBubble]}>
            <TypingDots />
          </View>
        )}

        {typingText !== null && (
          <View style={[styles.bubble, styles.botBubble]}>
            <Typography size="regular" style={styles.botText}>
              {typingText}
            </Typography>
          </View>
        )}
      </ScrollView>

      <View style={styles.composerArea}>{composer}</View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: 340,
    height: 460,
  },
  canvasLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  messages: {
    flex: 1,
  },
  messagesContent: {
    padding: 18,
    gap: 10,
  },
  bubble: {
    maxWidth: '85%',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: 'rgba(255,215,0,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.35)',
  },
  botText: {
    color: COLORS.cream,
  },
  userText: {
    color: COLORS.cream,
  },
  typingRow: {
    flexDirection: 'row',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  typingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: COLORS.cream,
  },
  composerArea: {
    minHeight: 56,
    paddingHorizontal: 14,
    paddingBottom: 14,
    justifyContent: 'center',
  },
  textComposer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  textInput: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    color: COLORS.cream,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,215,0,0.3)',
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.5)',
  },
  sendButtonText: {
    color: COLORS.gold,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
  },
  chip: {
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
  },
  chipText: {
    color: COLORS.cream,
  },
  colorSwatchWrapper: {
    alignItems: 'center',
    gap: 4,
  },
  colorSwatch: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  colorLabel: {
    color: COLORS.silverGray,
  },
});

export default FortuneChat;

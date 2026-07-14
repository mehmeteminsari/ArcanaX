import React, { useCallback, useEffect, useRef, useState } from 'react';
import MobileAds, {
  RewardedAd,
  RewardedAdEventType,
} from 'react-native-google-mobile-ads';
import { IconButton } from '../Button/IconButton';
import { Platform, StyleSheet, View } from 'react-native';
import i18n from '@/i18n';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { balanceActions } from '@/store/balance/balanceActions';
import { showToast } from '@/utils/showToast';
import { requestTrackingPermission } from 'react-native-tracking-transparency';
import { SIZES } from '@/styles/theme';
import { logger } from '@/utils';

const adUnitId = Platform.select({
  ios: 'ca-app-pub-4348716433106304/4541223694',
  android: 'ca-app-pub-4348716433106304/7546892492',
});

const Advert = () => {
  const dispatch = useAppDispatch();
  const { localeValue } = useAppSelector(state => state.settings);
  const { user } = useAppSelector(state => state.auth);
  const [rewarded, setRewarded] = useState<RewardedAd | null>(null);
  const [isPersonalized, setIsPersonalized] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const rewardedRef = useRef<RewardedAd | null>(null);

  const createRewardedAd = useCallback((personalized: boolean) => {
    // remove listeners from the previous instance before replacing it
    rewardedRef.current?.removeAllListeners();

    const newRewarded = RewardedAd.createForAdRequest(String(adUnitId), {
      requestNonPersonalizedAdsOnly: !personalized,
    });

    newRewarded.addAdEventListener(RewardedAdEventType.LOADED, () => {
      logger.info('Rewarded ad loaded successfully');
      setLoaded(true);
    });

    newRewarded.addAdEventListener(RewardedAdEventType.EARNED_REWARD, () => {
      logger.info('Rewarded ad closed, loading new ad');
      setLoaded(false);
      createRewardedAd(personalized);
    });

    newRewarded.load();
    rewardedRef.current = newRewarded;
    setRewarded(newRewarded);
  }, []);

  useEffect(() => {
    const initAds = async () => {
      const trackingStatus = await requestTrackingPermission();
      logger.info('Tracking Permission', { trackingStatus });
      setIsPersonalized(trackingStatus === 'authorized');

      MobileAds()
        .initialize()
        .then(statuses => {
          logger.info('Google Mobile Ads Başlatıldı', { statuses });
        });

      createRewardedAd(trackingStatus === 'authorized');
    };

    initAds();

    return () => {
      rewardedRef.current?.removeAllListeners();
    };
  }, [createRewardedAd]);

  useEffect(() => {
    if (!rewarded) return;

    const unsubscribeEarned = rewarded.addAdEventListener(
      RewardedAdEventType.EARNED_REWARD,
      async (reward: {amount: number}) => {
        logger.info('Kullanıcı ödül kazandı', { reward });
        await dispatch(
          balanceActions.addBalance({
            userId: String(user?.id),
            accountId: String(user?.accountId),
            balance: Number(reward.amount),
            amount: 0,
            transactionId: '',
            appTransactionId: '',
            originalTransactionId: '',
            storefrontId: '',
            productId: '',
          }),
        );

        await dispatch(
          balanceActions.getBalance({ accountId: String(user?.accountId) }),
        );

        showToast({
          message:
            i18n.t('ADD_BALANCE_SHEET.ADD', {
              locale: localeValue,
              bonus: `${reward.amount} jeton`,
            }) ?? '',
          type: 'success',
        });
      },
    );

    return () => {
      unsubscribeEarned();
    };
  }, [rewarded, dispatch, localeValue, user?.accountId, user?.id]);

  const handleAdPress = () => {
    if (loaded && rewarded) {
      rewarded?.show();
    } else {
      showToast({
        message: 'Reklam yükleniyor, lütfen bekleyin...',
        type: 'warning',
      });
    }
  };

  return (
    <View style={styles.container}>
      <IconButton
        iconName="advert"
        iconSize={30}
        buttonStyle={[
          styles.button,
          !loaded && styles.disabledButton,
        ]}
        iconStyle={styles.icon}
        text={i18n.t('ADS_BUTTON', { locale: localeValue })}
        handlePress={handleAdPress}
        disabled={!loaded}
      />
    </View>
  );
};

export default Advert;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    width: SIZES.width / 1.2,
  },
  disabledButton: {
    opacity: 0.6,
  },
  icon: {
    resizeMode: 'cover',
  },
});

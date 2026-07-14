import AsyncStorage from '@react-native-async-storage/async-storage';
import InAppReview from 'react-native-in-app-review';
import {logger} from '@/utils/logger';

const STORAGE_KEY = 'store_review_requested';

export const useStoreReview = () => {
  const checkReview = async (count: number) => {
    logger.debug('[StoreReview] checkReview()');
    logger.debug('[StoreReview] readingCount', {count});

    // En az 3 tarot kaydı olmalı
    if (count < 3) {
      logger.debug('[StoreReview] Not enough readings.');
      return;
    }

    // Daha önce denendi mi?
    const requested = await AsyncStorage.getItem(STORAGE_KEY);

    logger.debug('[StoreReview] requested', {requested});

    if (requested === 'true') {
      logger.debug('[StoreReview] Review request already attempted.');
      return;
    }

    try {
      const available = await InAppReview.isAvailable();

      logger.debug('[StoreReview] InAppReview available', {available});

      if (!available) {
        logger.debug('[StoreReview] InAppReview is not available.');
        return;
      }

      const result = await InAppReview.RequestInAppReview();

      logger.debug('[StoreReview] RequestInAppReview result', {result});

      // Bir daha deneme
      await AsyncStorage.setItem(STORAGE_KEY, 'true');

      logger.debug('[StoreReview] Review request marked as completed.');
    } catch (error) {
      logger.debug('[StoreReview] ERROR', {error});
    }
  };

  return {
    checkReview,
  };
};

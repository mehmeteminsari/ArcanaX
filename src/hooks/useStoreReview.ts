import AsyncStorage from '@react-native-async-storage/async-storage';
import InAppReview from 'react-native-in-app-review';

const STORAGE_KEY = 'store_review_requested';

export const useStoreReview = () => {
  const checkReview = async (count: number) => {
    console.log('[StoreReview] checkReview()');
    console.log('[StoreReview] readingCount:', count);

    // En az 3 tarot kaydı olmalı
    if (count < 3) {
      console.log('[StoreReview] Not enough readings.');
      return;
    }

    // Daha önce denendi mi?
    const requested = await AsyncStorage.getItem(STORAGE_KEY);

    console.log('[StoreReview] requested:', requested);

    if (requested === 'true') {
      console.log('[StoreReview] Review request already attempted.');
      return;
    }

    try {
      const available = await InAppReview.isAvailable();

      console.log('[StoreReview] InAppReview available:', available);

      if (!available) {
        console.log('[StoreReview] InAppReview is not available.');
        return;
      }

      const result = await InAppReview.RequestInAppReview();

      console.log('[StoreReview] RequestInAppReview result:', result);

      // Bir daha deneme
      await AsyncStorage.setItem(STORAGE_KEY, 'true');

      console.log('[StoreReview] Review request marked as completed.');
    } catch (error) {
      console.log('[StoreReview] ERROR:', error);
    }
  };

  return {
    checkReview,
  };
};
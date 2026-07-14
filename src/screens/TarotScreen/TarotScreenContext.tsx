import React, {
  createContext,
  useContext,
  ReactNode,
  useState,
  useCallback,
  useMemo,
} from 'react';
import {apiService} from '@/services/APIService';
import {logger} from '@/utils';

export type TarotServiceType = {
  id: string;
  name: string;
  engName: string;
  aim: string;
  usageArea: string;
  feature: string;
  type: string;
  price: string;
  count: string;
  status: string;
};
interface AppContextType {
  tarotService: TarotServiceType[];
  fetchTarotServices: () => void;
  loading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({children}) => {
  const [tarotService, setTarotService] = useState<TarotServiceType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const fetchTarotServices = useCallback(async (): Promise<
    TarotServiceType[]
  > => {
    try {
      setLoading(true);
      const response = await apiService.get<TarotServiceType[]>(
        'tarot/services',
      );
      setLoading(false);
      setTarotService(response.data);
      return response.data;
    } catch (error) {
      setLoading(false);
      logger.error('Tarot servisleri yüklenirken hata oluştu', error);
      throw new Error('Tarot servisleri yüklenemedi!');
    }
  }, []);

  const value = useMemo(
    () => ({tarotService, fetchTarotServices, loading}),
    [tarotService, fetchTarotServices, loading],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useTarotContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

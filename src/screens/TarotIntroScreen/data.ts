export interface TarotIntroCard {
  id: number;
  name: string;
  engName: string;
  keyword: string;
  meaning: string;
}

export const TAROT_INTRO_CARDS: TarotIntroCard[] = [
  {
    id: 0,
    name: 'Deli',
    engName: 'The Fool',
    keyword: 'Yeni Başlangıçlar',
    meaning:
      'Önünde bilinmeyen bir yol uzanıyor. Cesaretle ilk adımı at, evren seni şaşırtacak fırsatlarla karşılayacak.',
  },
  {
    id: 1,
    name: 'Büyücü',
    engName: 'The Magician',
    keyword: 'İrade Gücü',
    meaning:
      'İçindeki tüm kaynaklar hazır. Niyetini netleştir, çünkü istediğini yaratacak güç zaten elinde.',
  },
  {
    id: 2,
    name: 'Azize',
    engName: 'The High Priestess',
    keyword: 'Sezgi',
    meaning:
      'Cevap dışarıda değil, içinde saklı. Sessizliğe kulak ver, sezgilerin sana doğru yolu fısıldıyor.',
  },
  {
    id: 3,
    name: 'İmparatoriçe',
    engName: 'The Empress',
    keyword: 'Bolluk',
    meaning:
      'Bereket ve yaratıcılık kapını çalıyor. Kendine ve emeğine güven, meyveler yakında olgunlaşacak.',
  },
  {
    id: 6,
    name: 'Aşıklar',
    engName: 'The Lovers',
    keyword: 'Bağ ve Seçim',
    meaning:
      'Kalbinin sesini dinlemen gereken bir kavşaktasın. Doğru seçim, değerlerinle uyumlu olandır.',
  },
  {
    id: 8,
    name: 'Güç',
    engName: 'Strength',
    keyword: 'İç Güç',
    meaning:
      'Gerçek güç, sabır ve şefkatte gizlidir. Zorlukları yumuşaklıkla aşacak cesarete sahipsin.',
  },
  {
    id: 9,
    name: 'Ermiş',
    engName: 'The Hermit',
    keyword: 'İçe Dönüş',
    meaning:
      'Biraz yalnızlık, sana en çok ihtiyaç duyduğun berraklığı getirecek. Kendi ışığınla yolunu bul.',
  },
  {
    id: 10,
    name: 'Kader Çarkı',
    engName: 'Wheel of Fortune',
    keyword: 'Dönüşüm',
    meaning:
      'Hayatın çarkı yeniden dönüyor. Değişime direnmek yerine akışına bırak, kader senin lehine işliyor.',
  },
  {
    id: 11,
    name: 'Adalet',
    engName: 'Justice',
    keyword: 'Denge',
    meaning:
      'Attığın her adımın karşılığı geri dönecek. Dürüstlükle hareket et, denge kendiliğinden kurulacak.',
  },
  {
    id: 13,
    name: 'Ölüm',
    engName: 'Death',
    keyword: 'Dönüşüm',
    meaning:
      'Bir kapı kapanırken bir diğeri açılıyor. Eskiyi bırakmak, yeninin doğması için gerekli.',
  },
  {
    id: 14,
    name: 'Denge',
    engName: 'Temperance',
    keyword: 'Uyum',
    meaning:
      'Aşırılıklardan uzak dur, sabır ve ölçü sana huzur getirecek. Uyum, zamanla kendiliğinden gelişir.',
  },
  {
    id: 17,
    name: 'Yıldız',
    engName: 'The Star',
    keyword: 'Umut',
    meaning:
      'Karanlık bir dönemin ardından umut ışığı beliriyor. İnancını koru, iyileşme çoktan başladı.',
  },
  {
    id: 18,
    name: 'Ay',
    engName: 'The Moon',
    keyword: 'Sezgi ve Gizem',
    meaning:
      'Her şey ilk göründüğü gibi olmayabilir. Belirsizlikte bile sezgine güvenerek ilerle.',
  },
  {
    id: 19,
    name: 'Güneş',
    engName: 'The Sun',
    keyword: 'Neşe',
    meaning:
      'Aydınlık günler kapıda. Sevinç, başarı ve netlik seni bekliyor, sadece kabul etmen yeterli.',
  },
  {
    id: 20,
    name: 'Mahkeme',
    engName: 'Judgement',
    keyword: 'Uyanış',
    meaning:
      'İçindeki sesi duyma vakti geldi. Geçmişle yüzleşmek, seni gerçek potansiyeline uyandıracak.',
  },
  {
    id: 21,
    name: 'Dünya',
    engName: 'The World',
    keyword: 'Tamamlanma',
    meaning:
      'Bir döngü tamamlanıyor. Emeklerinin karşılığını alman ve yeni bir seviyeye geçmen an meselesi.',
  },
];

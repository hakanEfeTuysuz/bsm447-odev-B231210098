import AsyncStorage from '@react-native-async-storage/async-storage';

// Kaydedilenler telefonda AsyncStorage'da tek bir anahtar altında, JSON metni olarak durur.
// Böylece uygulama kapatılıp açılınca da kaybolmaz.
const DEPO_ANAHTARI = 'kaydedilenler';

// Bir kaydın benzersiz anahtarı: yıl + metin (Listedeki keyExtractor ile aynı)
export function kayitAnahtari(kayit) {
  return `${kayit.year}-${kayit.text}`;
}

// Kaydedilenlerin tamamını getirir (hiç yoksa boş dizi)
export async function kaydedilenleriGetir() {
  const json = await AsyncStorage.getItem(DEPO_ANAHTARI);
  return json ? JSON.parse(json) : [];
}

async function listeyiYaz(liste) {
  await AsyncStorage.setItem(DEPO_ANAHTARI, JSON.stringify(liste));
}

// Kayıt zaten kaydedilmiş mi?
export async function kayitliMi(kayit) {
  const liste = await kaydedilenleriGetir();
  return liste.some((k) => kayitAnahtari(k) === kayitAnahtari(kayit));
}

// Kaydı listenin başına ekler (zaten varsa tekrar eklemez)
export async function kaydet(kayit) {
  const liste = await kaydedilenleriGetir();
  if (!liste.some((k) => kayitAnahtari(k) === kayitAnahtari(kayit))) {
    await listeyiYaz([kayit, ...liste]);
  }
}

// Kaydı kaydedilenlerden çıkarır
export async function kayittanCikar(kayit) {
  const liste = await kaydedilenleriGetir();
  await listeyiYaz(liste.filter((k) => kayitAnahtari(k) !== kayitAnahtari(kayit)));
}

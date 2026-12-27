# Tarihte Ölümler

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi (2026–2027 Güz)

| | |
|---|---|
| **Öğrenci no** | B231210098 |
| **Öğrenci** | Hakan Efe Tüysüz |
| **Konu** | K07 · Tarihte Bugün (Türkçe Vikipedi) |
| **Varyant** | c · Ölümler |
| **Ek kural** | 1 · Aşağı çekince yenileme |
| **Kalıcı veri** | AsyncStorage (`@react-native-async-storage/async-storage`) |
| **Teknoloji** | React Native + Expo SDK 58, JavaScript, React Navigation 7 |

## APK ve video

- **APK:** https://expo.dev/artifacts/eas/_xR-BvKTGsolrv0Rd23zJjDeT7ea81UQPBU4yUaHt4U.apk
  (`eas build -p android --profile preview`). 14 Aralık'ta üretildi; Hakkında ekranı, Paylaş düğmesi ve son görünüm değişiklikleri bu APK'da yok, kaynak kodda var.
- **Ekran kaydı (59 sn):** https://github.com/hakanEfeTuysuz/bsm447-odev-B231210098/blob/main/ekran-goruntuleri/video.mp4
  Videoda sırasıyla: aşağı çekince yenileme, arama, Detay ve Kaydet, Kaydedilenler, uygulamayı kapatıp açınca kayıtların durması.
  Uygulama kapatılırken arka plandaki başka bir uygulama görünmesin diye o an bulanıklaştırıldı.

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| <img src="ekran-goruntuleri/liste.jpg" width="240" alt="Liste ekranı"> | <img src="ekran-goruntuleri/detay.jpg" width="240" alt="Detay ekranı"> | <img src="ekran-goruntuleri/kaydedilenler.jpg" width="240" alt="Kaydedilenler ekranı"> |

## Uygulama ne yapıyor?

Türkçe Vikipedi'den **bugünün tarihinde ölmüş kişileri** listeler.

**API:** `https://tr.wikipedia.org/api/rest_v1/feed/onthisday/deaths/{AA}/{GG}`

`{AA}/{GG}` kısmı kodda bugünün tarihinden üretilir (`padStart(2, "0")` ile; örnek `12/05`).

| Ekran | Gösterilenler |
|---|---|
| **Liste** | `year`, `text`, "x yıl önce" bilgisi, arama kutusu. Liste yıla göre yeniden eskiye sıralı. |
| **Detay** | `pages[0]` → `title` (isim), `extract` (özet), `thumbnail.source` (fotoğraf), "Kaydet / Kaydedilenlerden çıkar" düğmesi, "Paylaş" düğmesi (isim, yıl, kısa bilgi ve Vikipedi bağlantısı) |
| **Kaydedilenler** | Kaydedilen kişiler. Uygulama kapatılıp açılınca da yerinde durur; dokununca Detay açılır. |
| **Hakkında** | Ad soyad, öğrenci numarası ve sürüm (`app.json`'dan okunur). |

**Düzen:** Liste, Kaydedilenler ve Hakkında alt sekmelerde (Bottom Tab Navigator). Detay bunların üstünde açılır (Stack Navigator) ve kaydı `route.params` ile alır.

**Anahtar:** her kaydın anahtarı `year + text` (`keyExtractor`).

## Şartlar nasıl karşılandı?

- **Veri, uygulama çalışırken çekilir:** `fetch` + `useEffect` ([src/api/vikipedi.js](src/api/vikipedi.js)).
- **FlatList ve keyExtractor:** her iki listede de kullanılır.
- **Arama, büyük/küçük harf duyarsız:** iki taraf `toLocaleLowerCase('tr-TR')` ile küçültülür, böylece "İ/ı" harfleri de doğru eşleşir.
- **Konuya özel beklenti:**
  - tarih kodda üretilir;
  - her satırda "x yıl önce" yazar;
  - liste yıla göre yeniden eskiye sıralanır (`sort((a, b) => b.year - a.year)`).
- **Ek kural 1, aşağı çekince yenileme:** `FlatList`'e verilen `RefreshControl` ile çalışır. Liste aşağı çekilince veri yeniden çekilir ve bu sırada gösterge döner.
- **Kalıcı veri:** kaydedilenler AsyncStorage'da `kaydedilenler` anahtarı altında JSON metni olarak saklanır ([src/depolama/kaydedilenler.js](src/depolama/kaydedilenler.js)). Kaydedilenler sekmesi `useFocusEffect` ile her açılışta güncellenir.
- **Yükleniyor ve hata durumları:** veri gelirken gösterge döner. İnternet yoksa "İnternet bağlantısı yok" mesajı ve "Tekrar dene" düğmesi çıkar. Arama sonuç vermezse "Sonuç bulunamadı" yazar.

### Not: User-Agent

Vikipedi, kendini tanıtmayan istekleri (Android'in varsayılanı `okhttp` dahil) **403** ile reddeder. Bu yüzden istekler `User-Agent: TarihteOlumler/1.0` başlığıyla gönderilir.

Android'de `Image` bileşeni bu başlığı göndermediği için fotoğraflar görünmüyordu. Bu nedenle fotoğraflar da `fetch` ile indirilir, base64'e çevrilir ve öyle gösterilir.

## Çalıştırma

```bash
npm install
npx expo start
```

Çıkan QR kod, telefondaki Expo Go (SDK 58) ile okutulur.

## Proje yapısı

```
App.js                          Navigasyon (Bottom Tab + Stack)
src/api/vikipedi.js             Adres üretimi, veri ve fotoğraf indirme
src/depolama/kaydedilenler.js   AsyncStorage ile kaydet / çıkar / getir
src/screens/ListeEkrani.js      Liste, arama, sıralama, aşağı çekince yenileme
src/screens/DetayEkrani.js      Detay, Kaydet ve Paylaş düğmeleri
src/screens/KaydedilenlerEkrani.js  Kaydedilen kişiler
src/screens/HakkindaEkrani.js   Ad soyad, numara ve sürüm
src/tema.js                     Ortak renkler
eas.json                        APK derleme profili (preview → apk)
```

Veri kaynağı: [Vikipedi](https://tr.wikipedia.org), içerik CC BY-SA lisanslıdır.

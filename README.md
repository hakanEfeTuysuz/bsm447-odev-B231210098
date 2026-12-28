<div align="center">

<img src="assets/icon.png" width="110" alt="Tarihte Ölümler uygulama simgesi">

# Tarihte Ölümler

**Bugünün tarihinde hayatını kaybetmiş kişileri Türkçe Vikipedi'den getiren mobil uygulama**

![React Native](https://img.shields.io/badge/React%20Native-0.88-1E293B)
![Expo](https://img.shields.io/badge/Expo-SDK%2058-1E293B)
![JavaScript](https://img.shields.io/badge/JavaScript-1E293B)
![Android](https://img.shields.io/badge/Android-B91C1C)

[Ekran görüntüleri](#ekran-görüntüleri) · [Özellikler](#özellikler) · [Çalıştırma](#çalıştırma) · [Nasıl çalışıyor?](#nasıl-çalışıyor)

</div>

## Ödev bilgileri

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi (2026–2027 Güz)

| | |
|---|---|
| **Öğrenci** | Hakan Efe Tüysüz |
| **Öğrenci no** | B231210098 |
| **Konu** | K07 · Tarihte Bugün (Türkçe Vikipedi) |
| **Varyant** | c · Ölümler |
| **Ek kural** | 1 · Aşağı çekince yenileme |
| **Kalıcı veri** | AsyncStorage |

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|:---:|:---:|:---:|
| <img src="ekran-goruntuleri/liste.jpg" width="240" alt="Liste ekranı"> | <img src="ekran-goruntuleri/detay.jpg" width="240" alt="Detay ekranı"> | <img src="ekran-goruntuleri/kaydedilenler.jpg" width="240" alt="Kaydedilenler ekranı"> |

**[Ekran kaydını izle (59 sn)](https://github.com/hakanEfeTuysuz/bsm447-odev-B231210098/blob/main/ekran-goruntuleri/video.mp4)**: yenileme, arama, Detay ve Kaydet, uygulama kapatılıp açılınca kayıtların durması.

> Görüntüler ve video 15 Aralık'taki teslim sürümünden. Renkli başlık, Hakkında ekranı ve Paylaş düğmesi sonradan eklendi. Videoda, arka plandaki başka bir uygulamanın göründüğü an bulanıklaştırıldı.

## Özellikler

- **Bugünün listesi:** kişiler ölüm yılına göre yeniden eskiye sıralanır, yanında "x yıl önce" yazar.
- **Arama:** isim, meslek ya da yıla göre süzer. Büyük/küçük harfe bakmaz, Türkçe "İ/ı" harflerini doğru eşleştirir.
- **Aşağı çekince yenileme:** liste çekilince veri yeniden gelir, bu sırada gösterge döner.
- **Detay:** kişinin fotoğrafı, adı, ölüm yılı ve Vikipedi özeti.
- **Kaydetme:** kaydedilen kişiler uygulama kapatılıp açılınca da durur.
- **Paylaşma:** isim, yıl, kısa bilgi ve Vikipedi bağlantısı başka bir uygulamaya gönderilir.
- **İnternet yoksa:** anlaşılır bir mesaj ve "Tekrar dene" düğmesi çıkar.

## Çalıştırma

```bash
npm install
npx expo start
```

Çıkan QR kodu telefondaki Expo Go (SDK 58) ile okutun.

### APK

APK, EAS ile üretilir:

```bash
eas build -p android --profile preview
```

Teslimdeki APK 14 Aralık 2026'da üretildi ([derleme sayfası](https://expo.dev/accounts/hetman03/projects/bsm447-odev-B231210098/builds/9e5e47bb-6247-4693-8ac5-2b86a99de20f)). Expo dosyaları 14 gün sakladığı için indirme bağlantısının süresi 28 Aralık'ta doldu.

## Nasıl çalışıyor?

### Ekranlar

| Ekran | Gösterdikleri |
|---|---|
| **Liste** | `year`, `text`, "x yıl önce" ve arama kutusu |
| **Detay** | `pages[0]` içinden `title`, `extract`, `thumbnail.source`; Kaydet ve Paylaş düğmeleri |
| **Kaydedilenler** | Kaydedilen kişiler; dokununca Detay açılır |
| **Hakkında** | Ad soyad, öğrenci numarası ve sürüm |

Liste, Kaydedilenler ve Hakkında alt sekmelerdedir (Bottom Tab). Detay bunların üstünde açılır (Stack) ve kaydı `route.params` ile alır.

### Veri kaynağı

```
https://tr.wikipedia.org/api/rest_v1/feed/onthisday/deaths/{AA}/{GG}
```

Ay ve gün, bugünün tarihinden `padStart(2, "0")` ile üretilir (örnek: `12/05`).

### Kullanılan yapılar

| İş | Yapı | Dosya |
|---|---|---|
| Veriyi çekme | `fetch`, `useEffect` | [vikipedi.js](src/api/vikipedi.js), [ListeEkrani.js](src/screens/ListeEkrani.js) |
| Listeleme | `FlatList`, `keyExtractor` (`year + text`) | [ListeEkrani.js](src/screens/ListeEkrani.js) |
| Arama | `filter`, `toLocaleLowerCase('tr-TR')` | [ListeEkrani.js](src/screens/ListeEkrani.js) |
| Aşağı çekince yenileme | `RefreshControl` | [ListeEkrani.js](src/screens/ListeEkrani.js) |
| Kalıcı veri | AsyncStorage, `kaydedilenler` anahtarı, JSON | [kaydedilenler.js](src/depolama/kaydedilenler.js) |
| Sekmeye gelince güncelleme | `useFocusEffect` | [KaydedilenlerEkrani.js](src/screens/KaydedilenlerEkrani.js) |
| Paylaşma | `Share` | [DetayEkrani.js](src/screens/DetayEkrani.js) |
| Sayfa geçişleri | React Navigation 7 | [App.js](App.js) |

<details>
<summary><b>Karşılaşılan sorun: Android'de fotoğraflar neden görünmüyordu?</b></summary>

<br>

Vikipedi, kendini tanıtmayan istekleri (Android'in varsayılanı `okhttp` dahil) **403** ile reddeder. Bu yüzden istekler `User-Agent: TarihteOlumler/1.0` başlığıyla gönderilir.

Android'de `Image` bileşeni bu başlığı göndermediği için fotoğraflar gelmiyordu. Çözüm olarak fotoğraflar da `fetch` ile indirilir, base64'e çevrilir ve öyle gösterilir.

</details>

### Proje yapısı

```
App.js                              Navigasyon (Bottom Tab + Stack)
src/
├── api/vikipedi.js                 Adres üretimi, veri ve fotoğraf indirme
├── depolama/kaydedilenler.js       AsyncStorage ile kaydet / çıkar / getir
├── screens/
│   ├── ListeEkrani.js              Liste, arama, sıralama, yenileme
│   ├── DetayEkrani.js              Detay, Kaydet ve Paylaş
│   ├── KaydedilenlerEkrani.js      Kaydedilen kişiler
│   └── HakkindaEkrani.js           Ad soyad, numara ve sürüm
└── tema.js                         Ortak renkler
eas.json                            APK derleme ayarı
```

---

Veri kaynağı: [Vikipedi](https://tr.wikipedia.org). İçerik CC BY-SA lisanslıdır.

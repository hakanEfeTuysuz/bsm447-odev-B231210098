import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { fotografiIndir } from '../api/vikipedi';
import { kaydet, kayitliMi, kayittanCikar } from '../depolama/kaydedilenler';
import { renkler } from '../tema';

// Detay ekranı: seçilen kaydı navigasyon parametresiyle (route.params) alır.
export default function DetayEkrani({ route }) {
  const { kayit } = route.params;
  const [kayitli, setKayitli] = useState(false);

  // Ekran açılınca bu kayıt daha önce kaydedilmiş mi diye bak
  useEffect(() => {
    kayitliMi(kayit).then(setKayitli);
  }, [kayit]);

  // Düğmeye basınca: kayıtlıysa çıkar, değilse kaydet
  async function kaydetVeyaCikar() {
    if (kayitli) {
      await kayittanCikar(kayit);
    } else {
      await kaydet(kayit);
    }
    setKayitli(!kayitli);
  }

  // Kişinin Vikipedi sayfası: pages dizisinin ilk elemanı
  const sayfa = kayit.pages?.[0];
  // title alt çizgili gelir ("Wolfgang_Becker"); okunur hali titles.normalized'da
  const isim = sayfa?.titles?.normalized ?? sayfa?.title?.replaceAll('_', ' ') ?? kayit.text;
  const ozet = sayfa?.extract;
  const fotografAdresi = sayfa?.thumbnail?.source;
  const vikipediAdresi = sayfa?.content_urls?.mobile?.page;

  // Telefonun paylaşma menüsünü açar: isim, ölüm yılı, kısa bilgi ve Vikipedi bağlantısı
  function paylas() {
    const satirlar = [`${isim} (ölümü: ${kayit.year})`, kayit.text, vikipediAdresi];
    // filter(Boolean): bağlantı yoksa boş satır bırakma
    Share.share({ message: satirlar.filter(Boolean).join('\n') });
  }

  // İndirilen fotoğraf (base64 metin) ve indirme hatası
  const [fotograf, setFotograf] = useState(null);
  const [fotografHatasi, setFotografHatasi] = useState(false);

  // Fotoğrafı varsa ekran açılınca indir
  useEffect(() => {
    if (!fotografAdresi) return;
    fotografiIndir(fotografAdresi)
      .then(setFotograf)
      .catch((e) => {
        console.log('Fotoğraf hatası:', e.message);
        setFotografHatasi(true);
      });
  }, [fotografAdresi]);

  // Fotoğraf yoksa kutuda yazacak metin
  let fotografYazisi = 'Fotoğraf yok';
  if (fotografAdresi && fotografHatasi) fotografYazisi = 'Fotoğraf yüklenemedi';
  else if (fotografAdresi) fotografYazisi = 'Yükleniyor...';

  return (
    <ScrollView style={styles.kapsayici} contentContainerStyle={styles.icerik}>
      {fotograf ? (
        <Image source={{ uri: fotograf }} style={styles.fotograf} resizeMode="cover" />
      ) : (
        <View style={[styles.fotograf, styles.fotografYok]}>
          <Text style={styles.fotografYokYazi}>{fotografYazisi}</Text>
        </View>
      )}

      <Text style={styles.isim}>{isim}</Text>
      <Text style={styles.yil}>Ölüm yılı: {kayit.year}</Text>
      <Text style={styles.kisaBilgi}>{kayit.text}</Text>

      <Pressable style={styles.dugme} onPress={kaydetVeyaCikar}>
        <Text style={styles.dugmeYazi}>
          {kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>

      <Pressable style={styles.paylasDugmesi} onPress={paylas}>
        <Ionicons name="share-social-outline" size={18} color={renkler.lacivert} />
        <Text style={styles.paylasYazi}>Paylaş</Text>
      </Pressable>

      {ozet ? <Text style={styles.ozet}>{ozet}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: '#fff',
  },
  icerik: {
    padding: 16,
    alignItems: 'center',
  },
  fotograf: {
    width: 180,
    height: 240,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#eee',
  },
  fotografYok: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fotografYokYazi: {
    color: '#888',
  },
  isim: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  yil: {
    fontSize: 16,
    color: '#b91c1c',
    marginTop: 4,
  },
  kisaBilgi: {
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    marginTop: 8,
  },
  dugme: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: '#1e293b',
  },
  dugmeYazi: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  paylasDugmesi: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 9,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: renkler.lacivert,
    borderRadius: 8,
  },
  paylasYazi: {
    marginLeft: 6,
    fontSize: 15,
    fontWeight: 'bold',
    color: renkler.lacivert,
  },
  ozet: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
    marginTop: 16,
    alignSelf: 'stretch',
  },
});

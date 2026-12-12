import { useEffect, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ISTEK_BASLIKLARI } from '../api/vikipedi';
import { kaydet, kayitliMi, kayittanCikar } from '../depolama/kaydedilenler';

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
  const fotograf = sayfa?.thumbnail?.source;

  return (
    <ScrollView style={styles.kapsayici} contentContainerStyle={styles.icerik}>
      {fotograf ? (
        <Image
          // Vikipedi fotoğrafları da User-Agent olmadan 403 döndürür
          source={{ uri: fotograf, headers: ISTEK_BASLIKLARI }}
          style={styles.fotograf}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.fotograf, styles.fotografYok]}>
          <Text style={styles.fotografYokYazi}>Fotoğraf yok</Text>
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
  ozet: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
    marginTop: 16,
    alignSelf: 'stretch',
  },
});

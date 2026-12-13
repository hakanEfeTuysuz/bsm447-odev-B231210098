import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { olumleriGetir } from '../api/vikipedi';
import { kayitAnahtari } from '../depolama/kaydedilenler';

// Ölüm yılından bu yana geçen süreyi yazar. Örnek: 2024 → "2 yıl önce"
function kacYilOnce(yil) {
  const fark = new Date().getFullYear() - yil;
  return fark === 0 ? 'Bu yıl' : `${fark} yıl önce`;
}

// Liste ekranı: Vikipedi'den bugün ölmüş kişileri çekip listeler.
export default function ListeEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [arama, setArama] = useState('');

  // Ekran ilk açıldığında veriyi bir kez çek ([] = yalnızca ilk açılışta)
  useEffect(() => {
    olumleriGetir()
      // Yıla göre yeniden eskiye sırala. [...veri] ile kopya alıyoruz, asıl dizi bozulmasın.
      .then((veri) => setKayitlar([...veri].sort((a, b) => b.year - a.year)))
      .catch((e) => setHata(e.message))
      .finally(() => setYukleniyor(false));
  }, []);

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Text style={styles.hata}>Veri alınamadı: {hata}</Text>
      </View>
    );
  }

  // Arama büyük/küçük harf duyarsız: iki tarafı da Türkçe kurallarıyla küçültüyoruz (İ → i, I → ı)
  const aranan = arama.trim().toLocaleLowerCase('tr-TR');
  const gorunenKayitlar = kayitlar.filter((kayit) =>
    `${kayit.year} ${kayit.text}`.toLocaleLowerCase('tr-TR').includes(aranan)
  );

  return (
    <View style={styles.kapsayici}>
      <TextInput
        style={styles.aramaKutusu}
        placeholder="Ara (isim, meslek, yıl...)"
        value={arama}
        onChangeText={setArama}
      />
      <FlatList
        data={gorunenKayitlar}
        // Her satırın benzersiz anahtarı: yıl + metin (konu kartındaki "Anahtar")
        keyExtractor={kayitAnahtari}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Pressable
            style={styles.satir}
            onPress={() => navigation.navigate('Detay', { kayit: item })}
          >
            <View style={styles.ustSatir}>
              <Text style={styles.yil}>{item.year}</Text>
              <Text style={styles.yilOnce}>{kacYilOnce(item.year)}</Text>
            </View>
            <Text style={styles.metin}>{item.text}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    backgroundColor: '#fff',
  },
  aramaKutusu: {
    margin: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 15,
  },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  hata: {
    color: '#b91c1c',
    textAlign: 'center',
  },
  satir: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  ustSatir: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  yil: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#b91c1c',
  },
  yilOnce: {
    fontSize: 13,
    color: '#888',
  },
  metin: {
    fontSize: 15,
    color: '#333',
    marginTop: 2,
  },
});

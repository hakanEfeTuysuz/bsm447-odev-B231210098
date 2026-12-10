import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { olumleriGetir } from '../api/vikipedi';

// Liste ekranı: Vikipedi'den bugün ölmüş kişileri çekip listeler.
export default function ListeEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);

  // Ekran ilk açıldığında veriyi bir kez çek ([] = yalnızca ilk açılışta)
  useEffect(() => {
    olumleriGetir()
      .then((veri) => setKayitlar(veri))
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

  return (
    <FlatList
      data={kayitlar}
      // Her satırın benzersiz anahtarı: yıl + metin (konu kartındaki "Anahtar")
      keyExtractor={(kayit) => `${kayit.year}-${kayit.text}`}
      renderItem={({ item }) => (
        <Pressable
          style={styles.satir}
          onPress={() => navigation.navigate('Detay', { kayit: item })}
        >
          <Text style={styles.yil}>{item.year}</Text>
          <Text style={styles.metin}>{item.text}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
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
  yil: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#b91c1c',
  },
  metin: {
    fontSize: 15,
    color: '#333',
    marginTop: 2,
  },
});

import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { kaydedilenleriGetir, kayitAnahtari } from '../depolama/kaydedilenler';

// Kaydedilenler ekranı: AsyncStorage'daki kayıtları gösterir.
// Kayıtlar telefonda saklandığı için uygulama kapatılıp açılınca da yerinde durur.
export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]);

  // useFocusEffect: sekmeye her gelindiğinde çalışır (useEffect gibi yalnızca ilk açılışta değil).
  // Böylece Detay'da kaydet/çıkar yapıp dönünce liste güncel olur.
  useFocusEffect(
    useCallback(() => {
      kaydedilenleriGetir().then(setKayitlar);
    }, [])
  );

  if (kayitlar.length === 0) {
    return (
      <View style={styles.orta}>
        <Text style={styles.bos}>Kaydedilen kişi yok.</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.kapsayici}
      data={kayitlar}
      keyExtractor={kayitAnahtari}
      renderItem={({ item }) => (
        // Dokununca aynı Detay ekranı bu kayıtla açılır. Başka günlerin kişileri
        // Liste'de olmadığı için onları çıkarmanın tek yolu buradan Detay'a gitmek.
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
  kapsayici: {
    flex: 1,
    backgroundColor: '#fff',
  },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  bos: {
    color: '#555',
  },
  satir: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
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

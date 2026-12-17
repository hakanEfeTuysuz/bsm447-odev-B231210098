import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { olumleriGetir } from '../api/vikipedi';
import { kayitAnahtari } from '../depolama/kaydedilenler';
import { renkler } from '../tema';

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
  const [yenileniyor, setYenileniyor] = useState(false);

  // Veriyi çeker; hem ilk açılışta hem aşağı çekince yenilemede kullanılır
  async function veriyiGetir() {
    try {
      const veri = await olumleriGetir();
      // Yıla göre yeniden eskiye sırala. [...veri] ile kopya alıyoruz, asıl dizi bozulmasın.
      setKayitlar([...veri].sort((a, b) => b.year - a.year));
      setHata(null);
    } catch (e) {
      setHata(e.message);
    }
  }

  // Ortada dönen göstergeyle veriyi yükler (ilk açılış ve "Tekrar dene")
  function yukle() {
    setYukleniyor(true);
    veriyiGetir().finally(() => setYukleniyor(false));
  }

  // Ekran ilk açıldığında veriyi bir kez çek ([] = yalnızca ilk açılışta)
  useEffect(() => {
    yukle();
  }, []);

  // Ek kural 1: liste aşağı çekilince veriyi yeniden çek, bu sırada gösterge dönsün
  async function yenile() {
    setYenileniyor(true);
    await veriyiGetir();
    setYenileniyor(false);
  }

  if (yukleniyor) {
    return (
      <View style={styles.orta}>
        <ActivityIndicator size="large" color={renkler.kirmizi} />
      </View>
    );
  }

  if (hata) {
    return (
      <View style={styles.orta}>
        <Ionicons name="cloud-offline-outline" size={48} color={renkler.soluk} />
        <Text style={styles.hata}>{hata}</Text>
        <Text style={styles.ipucu}>İnternet bağlantını kontrol edip tekrar dene.</Text>
        <Pressable style={styles.tekrarDugmesi} onPress={yukle}>
          <Text style={styles.tekrarYazi}>Tekrar dene</Text>
        </Pressable>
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
      {/* Arama kutusu: solda büyüteç simgesi, sağında yazı alanı */}
      <View style={styles.aramaKutusu}>
        <Ionicons name="search" size={18} color={renkler.soluk} />
        <TextInput
          style={styles.aramaYazi}
          placeholder="Ara (isim, meslek, yıl...)"
          placeholderTextColor={renkler.soluk}
          value={arama}
          onChangeText={setArama}
        />
      </View>
      <FlatList
        data={gorunenKayitlar}
        // Her satırın benzersiz anahtarı: yıl + metin (konu kartındaki "Anahtar")
        keyExtractor={kayitAnahtari}
        keyboardShouldPersistTaps="handled"
        // Arama hiçbir kayıtla eşleşmezse boş ekran yerine bu yazı görünür
        ListEmptyComponent={<Text style={styles.sonucYok}>Sonuç bulunamadı</Text>}
        // Aşağı çekince yenileme: refreshing göstergeyi döndürür, onRefresh çekince çalışır
        refreshControl={
          <RefreshControl
            refreshing={yenileniyor}
            onRefresh={yenile}
            colors={[renkler.kirmizi]} // Android'de dönen göstergenin rengi
            tintColor={renkler.kirmizi} // iOS'ta dönen göstergenin rengi
          />
        }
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
    flexDirection: 'row',
    alignItems: 'center',
    margin: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: renkler.cizgi,
    borderRadius: 24,
    backgroundColor: renkler.kart,
  },
  aramaYazi: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 10,
    fontSize: 15,
    color: renkler.yazi,
  },
  orta: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  hata: {
    fontSize: 17,
    fontWeight: 'bold',
    color: renkler.yazi,
    textAlign: 'center',
    marginTop: 12,
  },
  sonucYok: {
    color: renkler.soluk,
    textAlign: 'center',
    marginTop: 32,
  },
  ipucu: {
    color: '#555',
    textAlign: 'center',
    marginTop: 4,
  },
  tekrarDugmesi: {
    marginTop: 16,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    backgroundColor: renkler.lacivert,
  },
  tekrarYazi: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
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

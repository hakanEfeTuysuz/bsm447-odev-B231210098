import { StyleSheet, Text, View } from 'react-native';

// Detay ekranı: seçilen kaydı navigasyon parametresiyle (route.params) alır.
export default function DetayEkrani({ route }) {
  const kayit = route.params?.kayit;

  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>Detay</Text>
      <Text style={styles.aciklama}>
        {kayit ? `${kayit.year} · ${kayit.text}` : 'Kayıt seçilmedi.'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kapsayici: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  baslik: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  aciklama: {
    color: '#555',
    textAlign: 'center',
  },
});

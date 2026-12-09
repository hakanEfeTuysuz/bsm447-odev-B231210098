import { Button, StyleSheet, Text, View } from 'react-native';

// Navigasyonu denemek için geçici örnek kayıt (yarın API verisiyle değişecek)
const ORNEK_KAYIT = { year: 1980, text: 'Örnek kişi, örnek açıklama' };

// Liste ekranı: Vikipedi'den bugünün ölümler listesini gösterecek.
export default function ListeEkrani({ navigation }) {
  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>Liste</Text>
      <Text style={styles.aciklama}>Bugün ölen kişiler burada listelenecek.</Text>
      <Button
        title="Örnek detayı aç"
        onPress={() => navigation.navigate('Detay', { kayit: ORNEK_KAYIT })}
      />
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
    marginBottom: 16,
  },
});

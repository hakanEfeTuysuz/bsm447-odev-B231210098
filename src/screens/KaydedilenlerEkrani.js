import { StyleSheet, Text, View } from 'react-native';

// Kaydedilenler ekranı: kaydedilen kişileri gösterecek (kalıcı veri: AsyncStorage).
export default function KaydedilenlerEkrani() {
  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>Kaydedilenler</Text>
      <Text style={styles.aciklama}>Kaydettiğin kişiler burada görünecek.</Text>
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

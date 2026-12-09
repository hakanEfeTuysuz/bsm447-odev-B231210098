import { StyleSheet, Text, View } from 'react-native';

// Liste ekranı: Vikipedi'den bugünün ölümler listesini gösterecek.
export default function ListeEkrani() {
  return (
    <View style={styles.kapsayici}>
      <Text style={styles.baslik}>Liste</Text>
      <Text style={styles.aciklama}>Bugün ölen kişiler burada listelenecek.</Text>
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

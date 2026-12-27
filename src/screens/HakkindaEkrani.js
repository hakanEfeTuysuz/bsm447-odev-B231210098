import { Text, View } from 'react-native';

import ayarlar from '../../app.json';

export default function HakkindaEkrani() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Hakan Efe Tüysüz</Text>
      <Text>B231210098</Text>
      <Text>Sürüm {ayarlar.expo.version}</Text>
    </View>
  );
}

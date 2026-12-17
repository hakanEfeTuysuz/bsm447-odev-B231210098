// Türkçe Vikipedi "Tarihte Bugün" API'si, varyant c: Ölümler
const TEMEL_ADRES = 'https://tr.wikipedia.org/api/rest_v1/feed/onthisday/deaths';

// Vikipedi, kimliği belirsiz istekleri (Android'in varsayılanı dahil) 403 ile reddeder.
// Bu yüzden uygulamanın adını User-Agent olarak gönderiyoruz (fotoğraflar için de gerekli).
export const ISTEK_BASLIKLARI = {
  'User-Agent': 'TarihteOlumler/1.0 (BSM447 ogrenci odevi)',
};

// Verilen tarihten (varsayılan: bugün) adresi üretir. Örnek: .../deaths/12/05
export function adresiUret(tarih = new Date()) {
  const ay = String(tarih.getMonth() + 1).padStart(2, '0'); // getMonth 0'dan başlar
  const gun = String(tarih.getDate()).padStart(2, '0');
  return `${TEMEL_ADRES}/${ay}/${gun}`;
}

// Bugün ölmüş kişilerin listesini getirir.
export async function olumleriGetir() {
  let cevap;
  try {
    cevap = await fetch(adresiUret(), { headers: ISTEK_BASLIKLARI });
  } catch {
    // fetch, sunucuya hiç ulaşamazsa (internet yok) hata fırlatır. Telefonun ham
    // hata metni ("java.net.UnknownHostException...") yerine anlaşılır bir mesaj veriyoruz.
    throw new Error('İnternet bağlantısı yok');
  }
  if (!cevap.ok) {
    throw new Error(`Sunucu hatası: ${cevap.status}`);
  }
  const veri = await cevap.json();
  return veri.deaths ?? [];
}

// Fotoğrafı fetch ile (User-Agent göndererek) indirir ve base64 metne çevirir.
// Image bileşeni Android'de bu başlığı göndermediği için Vikipedi 403 veriyordu;
// fetch ise başlığı gönderebiliyor (liste verisi de böyle geliyor).
export async function fotografiIndir(adres) {
  const cevap = await fetch(adres, { headers: ISTEK_BASLIKLARI });
  if (!cevap.ok) {
    throw new Error(`Fotoğraf alınamadı: ${cevap.status}`);
  }
  const dosya = await cevap.blob();
  // FileReader dosyayı "data:image/jpeg;base64,..." biçiminde bir metne çevirir
  return new Promise((tamam, hata) => {
    const okuyucu = new FileReader();
    okuyucu.onloadend = () => tamam(okuyucu.result);
    okuyucu.onerror = hata;
    okuyucu.readAsDataURL(dosya);
  });
}

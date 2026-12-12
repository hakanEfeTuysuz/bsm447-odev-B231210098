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
  const cevap = await fetch(adresiUret(), { headers: ISTEK_BASLIKLARI });
  if (!cevap.ok) {
    throw new Error(`Sunucu hatası: ${cevap.status}`);
  }
  const veri = await cevap.json();
  return veri.deaths ?? [];
}

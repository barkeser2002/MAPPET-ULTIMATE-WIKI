# IMappetStates

[← Mappet API](../index.md) · [← Master](../../wiki.md)

State'ler: sunucuya, oyuncuya ya da NPC'ye bağlı kalıcı sayı ve metin değerleri. Sunucu yeniden başlasa da korunur.

- Nasıl alınır: `oyuncu.getStates()`, `npc.getStates()`, `c.getServer().getStates()`
- Ayrıca bak: [Veri saklama](../../rehberler/veri-saklama/index.md) · [Kopya kâğıdı: state](../../kopya-kagidi/state.md)
- Özgün İngilizce Javadoc: [ai/api/IMappetStates.txt](../../ai/api/IMappetStates.txt)

## Okuma

- [`getNumber`](getNumber.md): Sayı değerini döndürür
- [`getString`](getString.md): Metin değerini döndürür
- [`has`](has.md): Bu kimlikte bir state var mı, söyler. "Değer 0" ile "hiç kaydedilmemiş" ayrımı yalnızca bununla yapılır
- [`isNumber`](isNumber.md): State'in sayı tuttuğunu söyler
- [`isString`](isString.md): State'in metin tuttuğunu söyler
- [`keys`](keys.md): Bütün state kimliklerini Java `Set` olarak döndürür

## Yazma

- [`setNumber`](setNumber.md): Sayı değeri yazar; state yoksa oluşturur
- [`setString`](setString.md): Metin değeri yazar; state yoksa oluşturur
- [`add`](add.md): Sayıya ekler (eksi değer çıkarır) ve yeni toplamı döndürür

## Silme

- [`reset`](reset.md): Tek bir state'i siler
- [`resetMasked`](resetMasked.md): `*` içeren kalıba uyan bütün state'leri siler
- [`clear`](clear.md): **Bütün** state'leri siler; geri alınamaz

## Yeni sürüm: süreli state

- [`setExpiry`](setExpiry.md): State'e saniye cinsinden ömür verir; süre dolunca state kendiliğinden silinir
- [`getExpiry`](getExpiry.md): State'in kalan süresini saniye olarak döndürür; süresi yoksa ya da dolmuşsa 0

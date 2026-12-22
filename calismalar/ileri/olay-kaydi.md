# Çalışma İ8: Olay kaydı ve sayfalı liste

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](olay-kaydi-2.md)

**Düzey:** ileri · **Süre:** 50 dk · **Önce oku:** [liste ve geçmiş](../../rehberler/veri-saklama/liste-ve-gecmis.md), [scriptten script çağırma](../../rehberler/sohbet-ve-komut/scriptten-script-cagirma.md) · **Önceki:** [B7](../baslangic/ilk-menu.md), [O8](../orta/siralama-tablosu.md)

## Görev

Sunucuda olanları kaydeden ve menüde gösteren bir script yaz (adı `kayit.js` olsun):

- `yaz(c, tur, metin)` bir satır eklesin. En çok 200 satır tutulsun, eskiler düşsün.
- Başka scriptler de satır ekleyebilsin.
- `main` son kayıtları en yeni üstte, sayfa başına 8 satır göstersin. "Önceki" ve "Sonraki" butonları çalışsın.
- Her satırda ne kadar önce olduğu yazsın: "3 dk önce".

## İpuçları

- Listeyi tek JSON olarak sunucu state'inde tut. Sona ekle, baştan kırp, gösterirken ters oku.
- Hangi sayfada olduğun menünün değil oyuncunun bilgisidir; state'inde dursun ya da menü yeniden kurulurken argümanla geçsin.
- Başka scriptten çağırmak için değeri olay nesnesine koy: `c.setValue(...)`, sonra `c.scheduleScript("kayit", "disardan", 1)`.

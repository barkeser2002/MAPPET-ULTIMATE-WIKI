# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 10/10 · [önceki](_analiz-9.md)

## Fonksiyon haritası (3/3): sahne
- [blokKati()](blokKati.md), [zeminBul()](zeminBul.md), [alanOlc()](alanOlc.md): katı blok mu, zemin yüksekliği, boş alan oranı
- [darbe()](darbe.md): 4 kademeli vuruş efekti
- [yereVurus()](yereVurus.md): yere çarpma tozu ve çatlakları
- [sarsintiVer()](sarsintiVer.md): sarsıntının süresini ve şiddetini kaydeder
- [mesajHerkes()](mesajHerkes.md), [actionbar()](actionbar.md), [baslik()](baslik.md): replik, aksiyon çubuğu, başlık
- [hasarUygula()](hasarUygula.md): `gercekHasar > 0` ise `damage()`
- [merkez()](merkez.md), [yumruk()](yumruk.md), [ayak()](ayak.md), [yonE()](yonE.md): dövüşçüye göre efekt noktaları
- [olaylariKur()](olaylariKur.md): tek seferlik olay listesi (`EVENTS`)
- [pencereleriKur()](pencereleriKur.md): süreli efekt listesi (`WINDOWS`)
- [hedefBulOyuncu()](hedefBulOyuncu.md): hedef oyuncuyu seçer
- [dovusBaslat()](dovusBaslat.md): sahneyi kurar ve tick döngüsünü başlatır
- [dovusBitir()](dovusBitir.md): morph, iksir ve state'leri geri alır
- [main()](main.md), [iptal()](iptal.md): giriş noktaları

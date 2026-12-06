# codemanskilltree.js — analiz

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](_analiz-2.md)

## Ne yapar
"Kanlı Ayın" yetenek ağacı: altı dal (dayanıklılık, kuvvet, kazı ve hız, korku, gölge, ritüel), her dalda dokuz kademe, üstte beş "kadim" mühür ve tek bir zirve. Oyuncu puanla düğüm açar; açık düğümler can, hasar, hız, kazma hızı, direnç, yenilenme ve gece görüşü verir. 2108 satır, 136 işlev.

## Giriş noktaları
- [main()](main.md): ağacı açar; özne oyuncu olmalıdır.
- [giris()](giris.md): `player_login`, `player_respawn` ve `server_load`. Etkileri uygular, bakım döngüsünü başlatır. Sunucu açılışında özne oyuncu olmadığı için yalnızca döngü başlar.
- [puanKazan()](puanKazan.md): özneye puan verir (görev ödülü). Miktar `c.getValue("miktar")` ile gelir.
- [puanVer()](puanVer.md): yalnızca yöneticiler. Hedef verilmezse bakılan oyuncuya, kimseye bakılmıyorsa kendine.
- [reset()](reset.md), [resetall()](resetall.md), [geriYukle()](geriYukle.md): sıfırlama ve sunucudaki yedekten geri getirme.
- [agacHandler()](agacHandler.md): arayüz işleyicisi; asıl iş [agacIsle()](agacIsle.md) içindedir.
- [morphDenetle()](morphDenetle.md), [bakimTick()](bakimTick.md): eski sürümde bağlanmış tetikleyiciler bozulmasın diye bırakılmış; ilki `giris` çağırır, ikincisi boştur.

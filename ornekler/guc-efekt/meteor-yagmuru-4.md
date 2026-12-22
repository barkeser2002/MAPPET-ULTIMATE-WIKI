# Örnek: Meteor yağmuru

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](meteor-yagmuru-3.md)

## Nasıl çalışıyor

- Bütün meteorlar baştan zamanlanır, her biri kendi döngüsünü yürütür. On dört döngü en çok dört beş tanesi aynı anda çalışacak biçimde yayılır (`uyari / aralik`).
- `zeminBul` her meteorun yerini zemine oturtur; yokuşta halkalar havada ya da toprağın içinde kalmaz.
- Uyarı halkası oyunun adaleti içindir. `uyari` değerini 10'un altına indirirsen kimse kaçamaz.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- `araziBoz` yerine kırılan blokları kaydedip geri getir, bkz. kır ve onar rehberi.
- Düşen yere 10 saniyeliğine rastgele bir ödül bırak: `dropItemStack` ile maden at.
- Etkinlik sürümü: oyuncuya değil komut bloğuna bağla, merkezi `CustomData` ile ver.

## İlgili sayfalar

- [Patlama ve yıldırım](../../rehberler/efektler/patlama-ve-yildirim.md)
- [Kır ve onar](../../rehberler/bloklar/kir-ve-onar.md)
- [Yere çakılma](yere-cakilma.md)

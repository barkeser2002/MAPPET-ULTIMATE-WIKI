# KaranlikKollar.js — analiz

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Kollar parçacıklarla çizilir ve oyuncuyu izler. Bir vuruş yalnızca bir fırlatma yapar; fırlatma bitene ve kısa kilit süresi dolana kadar yeni vuruş sayılmaz. Zırh yüzünden eksik kalan hasar doğrudan candan düşülür.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.

## Ayarlar
Dosyada açıklamalı 41 ayar var; ilk 14 tanesi:
- `YETKILILER` (`[]`): boş bırakırsan herkes kullanabilir. Sınırlamak için: ["Oyuncu1", "Oyuncu2"]
- `HIT_YARICAP` (`8`): etrafındaki bu mesafedeki (blok) varlıkların canı izlenir
- `HIT_MENZIL` (`6`): bakışın bu mesafedeki canı düşen varlığa denk gelirse "vurdum" sayılır
- `VURUS_KONI` (`0.75`): tam nişan olmasa da bakış yönüne bu kadar yakınsa (1 = tam karşı, 0.75 ≈ 41°) vuruş sayılır
- `SAVURMA_MESAFE` (`10`): vurulan kaç blok ileri savrulsun (bakış yönünde)
- `SAVURMA_TICK` (`10`): savrulma kaç tick sürsün (10 tick = yarım saniye; 10 blok / 10 tick = tick başına 1 blok)
- `SAVURMA_YAY` (`0.8`): savrulurken en fazla kaç blok yükselsin (hafif yay çizer)
- `SAVURMA_BEKLE` (`3`): kol hedefe çarpana kadar kaç tick geçsin (sonra savrulma başlar)
- `SAVURMA_KILIT` (`14`): fırlatma bittikten sonra kaç tick YENİ vuruş algılanmasın (üst üste vurunca zincirleme fırlatmayı engeller)
- `SAVURMA_HASAR` (`50`): fırlatılan varlığa eklenen NET hasar (0 yaparsan hasar vermez)
- `HASAR_ANI` (`"son"`): "son": fırlatma bitince hasar verilir (önerilen) "bas": fırlatma başlarken hasar verilir
- `VURUS_UZAMA` (`4`): kol hedefe uzanma süresi
- `VURUS_TUTMA` (`5`): kol hedefte kalıp onu itme süresi
- `VURUS_GERI` (`6`): kolun geri çekilme süresi

# klon_siluet.js — üst seviye kod

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
      tip:"§b§lYogunluk\n§7Tavan hizinda bir karede kac siluet birakilsin.\n§8Yavasladikca otomatik 1'e duser." },

    { id:"life",  st:"sil_life",  def:11,   min:3,    max:40,  step:1,    dec:0,
      name:"§aIz omru",   suf:" tick",
      tip:"§a§lIz omru\n§7Siluet kac tick ekranda kalsin (20 tick = 1 sn).\n§8Uzun deger = arkanda uzun kuyruk." },

    { id:"alpha", st:"sil_alpha", def:100,  min:10,   max:100, step:5,    dec:0,
      name:"§dSaydamlik", suf:" %",
      tip:"§d§lSaydamlik\n§7100 = tam gorunur net kopya.\n§7Dusuk = solgun hayalet iz.\n§8Blockbuster alfayi desteklemiyorsa\n§8seyreltme ile ayni his verilir." },

    { id:"min",   st:"sil_min",   def:0.45, min:0.05, max:2.00, step:0.05, dec:2,
      name:"§eHiz esigi", suf:" b/tick",
      tip:"§e§lHiz esigi\n§7SADECE 'Hiz' ve 'Sprint+Hiz' tetiginde kullanilir.\n§8vanilla: yurume 0.22 • sprint 0.28\n§8/speed ile bu degerler katlanir —\n§8'Hiz goster' ile olcup ayarla." },

    { id:"range", st:"sil_range", def:64,   min:16,   max:128, step:8,    dec:0,
      name:"§7Gorus",     suf:" blok",
      tip:"§7§lGorus mesafesi\n§7Kac blok uzaktaki oyuncular siluetleri gorsun." }
];

var FLAGS = [
    { id:"face",  st:"sil_face",  name:"Yone bak",
      tip:"§f§lYone bak\n§7ACIK: siluet gittigin yone bakar.\n§7KAPALI: siluet senin bakisini kopyalar." },

    { id:"debug", st:"sil_debug", name:"Hiz goster",
      tip:"§f§lHiz goster\n§7Action bar'da anlik hiz / tavan / siluet sayisi.\n§8Essentials /speed ile esik ayarlarken kullan." }
];

// Tetik modlari
var MODES = [
```

# HasarAlmamaPolat.js — analiz

[← HasarAlmamaPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Her tick çevredeki oyuncuların bakışı ölçülür. Vurabilecek konumda nişan alan biri varsa onun arkasına geçilir. Mermilerin (ok, kar topu, büyü mermisi) yörüngesi hesaplanır; isabet edecekse mermiye dik yönde, duvar ve boşluk denetlenerek kaçılır.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.

## Ayarlar
Dosyada açıklamalı 20 ayar var; ilk 14 tanesi:
- `ERISIM` (`4.0`): Bu mesafe içinde seni nişan alan oyuncunun arkasına geçilir (survival vuruş menzili ~3, creative ~5)
- `MESAFE` (`1.5`): Saldırganın kaç blok arkasına geçilsin
- `BEKLEME_MS` (`1000`): Art arda ışınlanma arasındaki en kısa süre (ms)
- `DEBUG` (`false`): true: ne olduğunu sohbete yazar (sorun giderme)
- `KORUMA_ARKAYA` (`true`): true: birinin arkasına geçince kısa süre hasar almazsın (sen vurmaya devam edersin)
- `KORUMA_MERMI` (`false`): true: mermiden yana kaçınca da aynı koruma verilir
- `KORUMA_SURE_TICK` (`60`): koruma kaç tick sürsün (20 tick = 1 sn; 60 = 3 sn)
- `KORUMA_SEVIYE` (`4`): Direnç seviyesi (amplifier): 4 = Direnç V = %100 hasar engeli. Daha düşük = kısmi koruma
- `MERMI_KAC` (`true`): true: sana doğru gelen ok / atılan şeyden otomatik yana kaçar
- `MERMI_MESAFE` (`2.0`): yana kaç blok kaçsın
- `MERMI_ISABET` (`1.2`): mermi seni bu kadar yaklaşarak geçecekse "isabet edecek" sayılır (blok)
- `MERMI_UFUK_TICK` (`8`): mermi en fazla kaç tick içinde sana ulaşacaksa kaçılsın
- `MERMI_TARAMA` (`24`): mermiler bu yarıçapta (blok) taranır; ok saniyede ~60 blok gider, geniş tut
- `MERMI_MIN_HIZ` (`0.4`): bundan yavaş giden şeyler mermi sayılmaz (blok/tick)

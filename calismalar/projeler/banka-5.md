# Proje P7: Banka ve havale

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](banka-4.md)

## Denetim listesi

- Üstünde 10 altın varken 11 yatır: reddedilmeli, sayı değişmemeli.
- Aynı butona çok hızlı bas: toplam altın (hesap + envanter) her zaman aynı kalmalı.
- Kendine, olmayan ada ve boş ada havale dene: üçü de reddedilmeli.
- 100 altın çek: 64 ve 36'lık iki yığın gelmeli.
- Envanter doluyken çek: altın yere düşmeli, kaybolmamalı.

## Geliştirme fikirleri

1. Günlük faiz: girişte son faiz gününe bak, geçen gün kadar ekle, en çok 7 gün say.
2. Menüdeki "1 külçe" yerine altın bloğu da yatırılsın (1 blok = 9 külçe). Çekerken blok mu külçe mi verilsin?
3. Havaleye yüzde 2 kesinti ekle. Kesintiyi yuvarlarken paranın bir kısmı kaybolur; nereye gittiğini de kaydet.

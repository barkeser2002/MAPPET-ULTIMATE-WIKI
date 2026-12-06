# Proje P3: Muhafız ekibi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](muhafiz-ekibi-6.md)

## Denetim listesi

- Şablon yokken çağır: hata mesajı gelmeli, yarım ekip kalmamalı.
- Bir muhafızı öldür, menüyü aç: sayı 2 görünmeli.
- Bir moba saldırt, mob ölünce: ekip kendiliğinden seni izlemeye dönmeli.
- Oyundan çık ve gir: muhafızlar kalkmış, kayıt bir sonraki döngü turunda temizlenmiş olmalı.

## Geliştirme fikirleri

1. Döngü bayrağı, döngü hatayla ölürse `true` kalır ve ekip yönetilmez olur. Bayrağı [İ4](../ileri/tek-dongu.md)'teki nabız damgasına çevir.
2. "Burada bekle" şu an yalnızca izlemeyi bırakır. Muhafızların noktaya dönmesi için [NPC davranışı](../../rehberler/npc/npc-davranis.md) tarifindeki `yuru` fonksiyonunu ve kayıtta bir `nokta` alanını kullan.
3. Sahibine vurana kendiliğinden saldırsınlar: [İ5](../ileri/npc-nobetci.md)'teki `hasar` fonksiyonunu ekibe uyarla.
4. Sunucu yeniden başlayınca NPC'ler dünyada kalır ama döngü ölür. `player_login` için bir `giris` fonksiyonu yaz: kayıt varsa döngüyü başlatsın.

Kaynak scriptler: `knullarmy.js`, `birak.js`, [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md), [`sessizbotgokuwhite.js`](../../root-scripts/sessizbotgokuwhite/index.md)

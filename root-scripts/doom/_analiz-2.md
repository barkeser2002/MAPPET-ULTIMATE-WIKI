# doom.js — analiz

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](_analiz.md) · [sonraki](_analiz-3.md)

- [modAc()](modAc.md) yalnızca açar, [modKapat()](modKapat.md) yalnızca kapatır.
- [panel()](panel.md): ayar paneli.
- [ucus()](ucus.md): uçuşu açar ya da kapatır. Saniyede Tech harcar.
- [hiz()](hiz.md): uçuş hız kademesi (1, 2, 3, sonra yine 1).
- [blink()](blink.md): Blink, bakılan yere ışınlanma. Magic 10, bekleme 8 tick.
- [shock()](shock.md): Shock, hedefe elektrik verir ve yakındakilere seker. Tech 12, bekleme 16 tick.
- [blast()](blast.md): Blast, şarj edilip fırlatılan patlayan top. Tech 20, bekleme 30 tick. Sürekli.
- [kalkan()](kalkan.md): Force Field, hasarı azaltan ve yaklaşanı iten kalkan. Aç ya da kapa, açıkken saniyede Tech harcar.
- [doombot()](doombot.md): Doombot, 90 saniye savaşan kopyalar. Tech 30, bekleme 300 tick. [botGeri()](botGeri.md) botları geri çağırır.
- [telekinezi()](telekinezi.md): Telekinesis, bakılan varlıkları imlece hapseder. Aç ya da kapa. [firlat()](firlat.md) tutulanları bakılan yöne fırlatır.
- [portal()](portal.md): Portal. Birinci çağrı A, ikinci çağrı B, üçüncü çağrı ikisini kapatır. Magic 10.
- [bolt()](bolt.md): Mystic Bolt, seri büyü mermisi. Mermi başına Magic 4. Sürekli.
- [lanet()](lanet.md): Curse, yavaşlatan ve hasar veren lanet çemberi. Magic 20, bekleme 240 tick.
- [isin()](isin.md): Death Ray, varlıkların içinden geçen ve blok parçalayan ışın. Tech ve Magic birlikte. Sürekli.
- [ulti()](ulti.md): Judgment. Tech ve Magic 80, bekleme 1200 tick.

Sürekli yetenekler (blast, bolt, isin) ilk çağrıda başlar, ikinci çağrıda biter. Tuş tetikleyicisine bağlanırsa kaydın "toggle" kutusu işaretlenir: tetikleyici `down` değerini 1 ve 0 olarak yollar, [basildi()](basildi.md) bunu okur ve yetenek tuşa basılı tutuldukça çalışır.

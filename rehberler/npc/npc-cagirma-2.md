# Rehber: NPC çağırma ve kaldırma

[← NPC yönetimi](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](npc-cagirma.md)

Birden çok NPC üretirken ya hep ya hiç davran: biri üretilemezse o ana kadar üretilenleri kaldır.

```javascript
var uretilen = [];

try
{
    for (var n = 0; n < noktalar.length; n++)
    {
        var npc = world.spawnNpc(SABLON, noktalar[n].x, noktalar[n].y, noktalar[n].z);

        if (!npc) throw new Error("NPC şablonu bulunamadı: " + SABLON);

        uretilen.push(npc);
    }
}
catch (hata)
{
    for (var k = 0; k < uretilen.length; k++) uretilen[k].remove();

    p.send("§cBirlik çağrılamadı. " + hata);
}
```

Kaldırma: `npc.remove()` iz bırakmadan siler, `npc.kill()` ölüm animasyonu ve ganimetle öldürür.

Sonradan bulmak için NPC'nin kimliğini sakla (`npc.getUniqueId()`); ad ile aramak aynı adlı başka NPC'leri de getirir, bkz. [seçici ile bulma](../hedefleme/secici-ile-bulma.md).

Dikkat edilecekler:

- Her çağrıya üst sınır koy (`knullarmy.js` kişi başı 40 asker sınırı ve 10 dakikalık ömür kullanır). Sınırsız çağırma sunucuyu kilitler.
- Yöneticiler için acil temizlik yolu bırak. Scriptin başına yorum olarak yaz: `/kill @e[tag=...]` ya da bir "dağıt" işlevi.
- NPC'ler dünyayla birlikte kaydedilir. Script yeniden yüklense de dururlar; sahibi çıkan NPC'leri ne yapacağına karar ver (beklet, kaldır).
- Yüklü olmayan bölgeye NPC üretilemez; noktayı oyuncunun yakınında seç.

Kaynak scriptler: `lokiiluzyon.js`, `raxxaniluzyon.js`, [`npcherobrinewhitegoku.js`](../../root-scripts/npcherobrinewhitegoku/index.md), [`sessizbotgokuwhite.js`](../../root-scripts/sessizbotgokuwhite/index.md), `knullarmy.js`

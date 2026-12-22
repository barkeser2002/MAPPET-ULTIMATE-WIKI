# Örnek: Sohbet filtresi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](sohbet-filtresi-2.md) · [sonraki](sohbet-filtresi-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getStates().getNumber("rp_yetkili") === 1) return;

    var m = String(c.getValue("message") || "").trim(), ilk = m.split(/\s+/)[0].toLowerCase();

    if (MUAF.indexOf(ilk) >= 0) return;

    // Kelime ve adres komutlarda da aranır: "!fatura" ya da "!ooc" ile de başkasına yazı gider
    var konusma = ilk.charAt(0) !== "!" || KONUSMA.indexOf(ilk) >= 0;
    var sebep = kotuMu(m) ? "Uygunsuz kelime." : adresVar(m) ? "Bağlantı paylaşmak yasak." : konusma ? hizBak(p, m.toLowerCase()) : null;

    if (sebep) { c.cancel(); p.send("§c" + sebep); return; }

    // Uzun ve tamamı büyük harf: silmek yerine uyar
    if (konusma && m === m.toUpperCase() && m.replace(/[^A-ZÇĞİÖŞÜ]/g, "").length > 10) p.sendActionBar("§eBüyük harfle yazmamaya çalış.");
}

// Engellenen mesaj süreyi yenilemez
function hizBak(p, kucuk)
{
    var id = p.getUniqueId(), gecen = Date.now() - Number(mappet.get("filtre.an." + id) || 0);

    if (gecen < ARA_MS) return "Çok hızlı yazıyorsun.";
    if (gecen < TEKRAR_MS && mappet.get("filtre.son." + id) === kucuk) return "Aynı mesajı tekrarlama.";

    mappet.set("filtre.an." + id, Date.now());
    mappet.set("filtre.son." + id, kucuk);

    return null;
}
```

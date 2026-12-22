# Örnek: Mesai ve maaş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](mesai-maas.md) · [sonraki](mesai-maas-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;
    if (String(c.getValue("message") || "").trim().toLowerCase() !== "!mesai") return;

    c.cancel();

    var st = p.getStates(), meslek = String(st.getString("rp_meslek"));

    if (!UCRET.hasOwnProperty(meslek)) { p.send("§cMesleğin mesaili değil."); return; }

    if (st.getNumber("rp_mesai") === 1) { bitir(p); return; }

    st.setNumber("rp_mesai", 1);
    st.setNumber("rp_mesai_ms", 0);
    p.send("§aMesai başladı. §7Dakikası " + UCRET[meslek] + " TL, " + ODEME_DK + " dakikada bir ödenir.");
}

// Saniyede bir çalışır; geçen süreyi saatten hesaplar, sunucu yavaşlasa da şaşmaz
function tik(c)
{
    var simdi = Date.now(), son = Number(mappet.get("mesai.son") || simdi);
    var gecen = Math.min(simdi - son, 5000);

    mappet.set("mesai.son", simdi);

    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates();

        // rp_afk bayrağını afk-durumu.js yazar; o script kurulu değilse 0 gelir
        if (st.getNumber("rp_mesai") !== 1 || st.getNumber("rp_afk") === 1) continue;

        st.add("rp_mesai_ms", gecen);

        if (st.getNumber("rp_mesai_ms") >= ODEME_DK * 60000) ode(p);
    }
}
```

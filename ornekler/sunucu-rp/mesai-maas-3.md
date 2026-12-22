# Örnek: Mesai ve maaş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](mesai-maas-2.md) · [sonraki](mesai-maas-4.md)

## Kod (devam)

```javascript
// Biriken tam dakikaları öder, artan saniyeleri saklar
function ode(p)
{
    var st = p.getStates(), dk = Math.floor(st.getNumber("rp_mesai_ms") / 60000);
    var tutar = dk * (UCRET[String(st.getString("rp_meslek"))] || 0);

    st.setNumber("rp_mesai_ms", st.getNumber("rp_mesai_ms") - dk * 60000);

    if (tutar < 1) return;

    st.setNumber(PARA, st.getNumber(PARA) + tutar);
    p.send("§aMaaş: +" + tutar + " TL §7(" + dk + " dakika)");
}

function bitir(p)
{
    ode(p);
    p.getStates().setNumber("rp_mesai", 0);
    p.send("§7Mesai bitti.");
}

function cikis(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer() && p.getStates().getNumber("rp_mesai") === 1) bitir(p);
}
```

## Ayarlar

- `UCRET`: mesaisi olan meslekler ve dakika ücretleri. Tabloda olmayan meslek mesaiye giremez.
- `ODEME_DK`: maaşın kaç dakikada bir ödeneceği.

## Nasıl çalışır

- `tik` süreyi tick sayarak değil saate bakarak ölçer. Sunucu yavaşlasa da bir dakika bir dakikadır. Sunucu uzun süre donarsa tek seferde en çok 5 saniye yazılır.
- `rp_afk` 1 iken süre işlemez. Bu değeri [AFK durumu](afk-durumu.md) scripti yazar, o kurulu değilse herkes etkin sayılır.
- `rp_mesai` başka scriptlerin de baktığı ortak işarettir. [Çağrı merkezi](cagri-merkezi.md) yalnız mesaidekilere haber verir.
- Mesai bitince tamamlanmamış dakika ödenmez.

## Geliştirme fikirleri

- Maaşı yalnız görev bölgesinde işlet, örneğin polis karakola uzaksa sayma.
- Haftalık mesai süresini ayrı bir state'te topla ve yetkiliye listele.

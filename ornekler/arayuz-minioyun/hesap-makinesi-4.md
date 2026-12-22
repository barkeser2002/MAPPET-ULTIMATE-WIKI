# Örnek: Hesap makinesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](hesap-makinesi-3.md) · [sonraki](hesap-makinesi-5.md)

## Kod (devam)

```javascript
// 0.1 + 0.2 = 0.30000000000000004 çıkmasın diye 10 basamağa yuvarlanır
function kisalt(n)
{
    if (!isFinite(n)) return "Hata";

    var t = String(Number(n.toPrecision(10)));

    return t.length > 16 ? n.toExponential(6) : t;
}

function hesapla(a, islem, b)
{
    if (islem === "+") return a + b;
    if (islem === "-") return a - b;
    if (islem === "x") return a * b;
    if (islem === "/") return a / b;

    return b;
}

function bas(s, k)
{
    if (s.ekran === "Hata" && k !== "C") return;

    if (/^[0-9]$/.test(k))
    {
        s.ekran = (s.yeni || s.ekran === "0") ? k : (s.ekran.length < 12 ? s.ekran + k : s.ekran);
        s.yeni = false;
    }
    else if (k === ".")
    {
        if (s.yeni) { s.ekran = "0."; s.yeni = false; }
        else if (s.ekran.indexOf(".") < 0) s.ekran += ".";
    }
    else if (k === "C") { s.ekran = "0"; s.sol = null; s.islem = ""; s.yeni = true; }
    else if (k === "<")
    {
        var kisa = s.yeni ? "" : s.ekran.slice(0, -1);

        s.ekran = kisa === "" || isNaN(Number(kisa)) ? "0" : kisa;       // "-" ya da "5e-" kalmasın
    }
    else if (k === "±") s.ekran = kisalt(-Number(s.ekran));
    else if (k === "%") s.ekran = kisalt(Number(s.ekran) / 100);
    else
    {
        // + - x / = : bekleyen işlemi bitir, sonra yenisini beklet
        if (s.sol !== null && !s.yeni) s.ekran = kisalt(hesapla(s.sol, s.islem, Number(s.ekran)));

        if (k === "=" || s.ekran === "Hata") { s.sol = null; s.islem = ""; }
        else { s.sol = Number(s.ekran); s.islem = k; }

        s.yeni = true;
    }
}
```

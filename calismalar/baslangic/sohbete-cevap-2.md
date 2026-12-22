# Çalışma B12: Sohbete cevap veren script

[← Başlangıç](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sohbete-cevap.md) · [sonraki](sohbete-cevap-3.md)

## Çözüm

```javascript
var ARALIK_MS = 30000;

var CEVAPLAR = [
    { id: "discord", kelimeler: ["discord", "dc adres"], yazi: "§9Discord adresimiz panoda: §f/spawn" },
    { id: "kural", kelimeler: ["kural", "yasak mı"], yazi: "§6Kurallar doğuş noktasındaki tabelada." },
    { id: "para", kelimeler: ["nasıl para", "para kas"], yazi: "§aİlk paranı maden ve günlük ödülden kazanırsın." }
];

function bul(mesaj)
{
    for (var i = 0; i < CEVAPLAR.length; i++)
    {
        var k = CEVAPLAR[i].kelimeler;

        for (var j = 0; j < k.length; j++)
        {
            if (mesaj.indexOf(k[j]) !== -1) return CEVAPLAR[i];
        }
    }

    return null;
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var cevap = bul(String(c.getValue("message") || "").toLowerCase());

    if (!cevap) return;

    var st = p.getStates(), anahtar = "cevap_" + cevap.id, simdi = Date.now();

    if (simdi - st.getNumber(anahtar) < ARALIK_MS) return;

    st.setNumber(anahtar, simdi);

    c.scheduleScript(1, function (c2) { p.send(cevap.yazi); });
}
```

## Neden böyle

- `c.cancel()` yok. Bu script sohbeti dinler, değiştirmez; iptal etseydi oyuncunun sorusu kimseye görünmezdi.
- `bul` ya tablodan bir kayıt ya da `null` döndürür. Arama ile yapılacak iş ayrıldığı için `main` düz bir listeye benziyor.
- Anahtar adı cevabın kimliğinden üretiliyor (`cevap_kural`). Her cevabın kendi bekleme süresi olur.
- Bir tick sonra oyuncu nesnesini doğrudan kullanmak güvenli sayılır; saniyeler sonrasına zamanlasaydık adıyla yeniden bulurduk ([hata avı H9](../hata-avi/bayat-oyuncu.md)).

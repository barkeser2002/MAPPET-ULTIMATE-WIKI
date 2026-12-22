# Örnek: Zenginler listesi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](zenginler.md) · [sonraki](zenginler-3.md)

## Kod (devam)

```javascript
// Oyuncu çıkarken son servetini listeye yaz
function cikis(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) listeYaz(c, isle(listeOku(c), p));
}

function isle(liste, p)
{
    var st = p.getStates(), kimlik = String(p.getUniqueId());
    var para = Math.floor(st.getNumber("rp_para") + st.getNumber("rp_banka"));

    var yeni = liste.filter(function (k) { return k.kimlik !== kimlik; });

    yeni.push({ kimlik: kimlik, ad: String(p.getName()), para: para });
    yeni.sort(function (a, b) { return b.para - a.para; });

    return yeni.slice(0, SAKLA);
}

function listeOku(c)
{
    try { return JSON.parse(String(c.getServer().getStates().getString(ANAHTAR)) || "[]"); }
    catch (e) { return []; }
}

function listeYaz(c, liste)
{
    c.getServer().getStates().setString(ANAHTAR, JSON.stringify(liste));
}
```

## Ayarlar

- `EN_COK`: ekranda görünen sıra sayısı.
- `SAKLA`: kayıtta tutulan oyuncu sayısı. `EN_COK` değerinden büyük kalsın.
- `ANAHTAR`: listenin yazıldığı sunucu state'i.

## Nasıl çalışır

- Script, çevrimdışı oyuncunun state'ini okuyamaz. Bu yüzden `cikis`, oyuncu ayrılırken servetini sunucu state'ine JSON olarak yazar.
- `main` listeyi göstermeden önce çevrimiçi oyuncuların kaydını tazeler, böylece çevrimiçi olanların sırası her zaman günceldir.
- Kayıtta 50 kişi durur, ekrana 10 kişi çıkar. Üst sıradaki biri parasını harcayınca on birinci oyuncu yerini alabilir.

## Geliştirme fikirleri

- Yetkilileri listeden çıkar: `isle` içinde `rp_yetkili` değerine bak.
- Oyuncunun kendi sırasını listenin altına ekle.

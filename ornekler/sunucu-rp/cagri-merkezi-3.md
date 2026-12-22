# Örnek: Çağrı merkezi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](cagri-merkezi-2.md) · [sonraki](cagri-merkezi-4.md)

## Kod (devam)

```javascript
function cevapla(c, p, no)
{
    var liste = cagrilar(), st = p.getStates(), bulunan = null;

    liste.forEach(function (x) { if (x.no === no) bulunan = x; });

    if (!bulunan) { p.send("§cBu çağrı yok ya da başkası üstlendi."); return; }
    if (String(st.getString("rp_meslek")) !== bulunan.meslek || st.getNumber("rp_mesai") !== 1) { p.send("§cBu çağrı senin görevin değil."); return; }

    mappet.set("cagri.liste", JSON.stringify(liste.filter(function (x) { return x.no !== no; })));

    gorevliler(c, bulunan.meslek).forEach(function (g) { g.send("§7#" + no + " çağrısını §f" + p.getName() + " §7üstlendi."); });

    var arayan = c.getServer().getPlayer(bulunan.arayan);

    if (arayan) arayan.send("§a" + p.getName() + " yola çıktı.");
}
```

## Ayarlar

- `HATLAR`: komut, meslek ve sohbette görünen ad. Yeni bir hat için satır eklemen yeter.
- `BEKLEME_MS`: aynı oyuncunun iki çağrısı arasındaki süre.
- `OMUR_MS`: cevaplanmayan çağrının silinme süresi.

## Nasıl çalışır

- Görevde kimse yoksa çağrı kaydedilmez ve bekleme süresi başlamaz. Oyuncu biraz sonra yeniden deneyebilir.
- Çağrı üstlenilince listeden silinir. İkinci görevli aynı numarayı yazarsa çağrının alındığını görür.
- Çağrılar bellekte durur (`cagri.liste`), sunucu yeniden başlayınca silinir. Eski çağrılar için ayrı bir döngü yoktur, `cagrilar` her okumada süresi geçenleri ayıklar.

## Geliştirme fikirleri

- Üstlenen görevliye arayanın yönünü ve uzaklığını göster: [kargo mesleğindeki](kargo-meslegi.md) `yolGoster` buna uyar.
- Olay yerine varan görevliye küçük bir ödeme yap.
- Konumu tam vermek yerine en yakın bölgenin adını yaz.

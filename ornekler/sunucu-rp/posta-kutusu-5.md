# Örnek: Posta kutusu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](posta-kutusu-4.md) · [sonraki](posta-kutusu-6.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast()), l = kutu(c, p.getUniqueId()), st = p.getStates(), sira = Math.floor(st.getNumber("rp_posta_sira"));

    if (son === "onceki" && sira > 0) menuAc(c, p, sira - 1);
    else if (son === "sonraki" && sira < l.length - 1) menuAc(c, p, sira + 1);
    else if (son.indexOf("sil_") === 0)
    {
        // Mektup sırasıyla değil kimliğiyle silinir: çift tık sıradaki okunmamış mektubu götürmesin
        var m = l.filter(function (k) { return "sil_" + k.an === son; })[0];

        if (!m) return;

        l.splice(l.indexOf(m), 1);
        kutuYaz(c, p.getUniqueId(), l);                             // önce sil, sonra parayı ver
        st.setNumber(PARA, st.getNumber(PARA) + m.para);

        if (m.para > 0) p.send("§a+" + m.para + " TL §7(" + m.kim + ")");

        menuAc(c, p, Math.max(0, Math.min(sira, l.length - 1)));
    }
}
```

## Ayarlar

- `PARA`: paranın kesildiği ve eklendiği state.
- `KUTU_BOYU`: bir kutuda durabilecek mektup sayısı. Kutu doluysa mektup gitmez ve para kesilmez.
- `ARA_MS`: aynı oyuncunun iki mektubu arasındaki en kısa süre.

## Nasıl çalışır

- Çevrimdışı oyuncunun state'lerine ulaşılamaz. Bu yüzden kutular oyuncuda değil, sunucu state'inde `rp_posta.<uuid>` adıyla durur.
- `giris` her girişte adı UUID ile eşler (`rp_uuid.<ad>`). Script kurulduktan sonra hiç girmemiş oyuncuya mektup gönderilemez.
- Para gönderildiği anda kesilir ve mektubun içinde bekler. `handler` önce mektubu siler, sonra parayı verir.

# codemanmorph.js — butonlariAyarla() (satır 194)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function butonlariAyarla(uc, t) {
    var e = uc.get("btn_erkek"), k = uc.get("btn_kadin"), a = uc.get("btn_aci"), m = uc.get("btn_olustur");
    if (e) { e.background(rgb(t.cinsiyet === "erkek" ? 0x5a0d12 : 0x170709)); e.color(rgb(t.cinsiyet === "erkek" ? RENK.beyaz : RENK.silik)); }
    if (k) { k.background(rgb(t.cinsiyet === "kadin" ? 0x5a1030 : 0x170709)); k.color(rgb(t.cinsiyet === "kadin" ? RENK.beyaz : RENK.silik)); }
    if (a) a.label("ACI: " + ACI_AYARLARI[t.aci].ad);
    if (m) {
        var ok = skinURLGecerli(t.skin);
        m.background(rgb(ok ? 0xa8161d : 0x2a0a0d));
        m.color(rgb(ok ? RENK.beyaz : RENK.silik));
    }
}
```

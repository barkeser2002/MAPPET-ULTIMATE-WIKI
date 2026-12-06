# test.js — modalHedefAd() (satır 2503)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function modalHedefAd(p, st) {
    if (st.modal === "file_rename" || st.modal === "file_del") {
        var f = dosyaBul(p, st.modalId);
        return f ? f.ad : "-";
    }
    if (st.modal === "galeri_rename" || st.modal === "galeri_del") {
        var g = galeriBul(p, st.modalId);
        return g ? g.ad : "-";
    }
    if (st.modal === "file_new") return dosyaYolStr(p, st.fileFolder);
    return "";
}
```

# ezoic_radyasyon.js — main() (satır 390)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var msg = c.getValue("message");
    if (msg != null) {
        var lowerMsg = String(msg).toLowerCase();
        
        // Chat eventlerinde "Ezoic" kontrolü yapıp boş log atmasın diye yardım vs kontrolünden önce check ediyoruz
        var player = c.getSubject();
        if (!player) return;
        
        if (lowerMsg === "yardım" || lowerMsg === "yardim") {
            yardim(c);
            try { c.cancel(); } catch(e) {}
        }
        else if (lowerMsg === "klon") {
            kacis_klonu(c);
            try { c.cancel(); } catch(e) {}
        } 
        else if (lowerMsg === "yüksel" || lowerMsg === "yuksel") {
            lanetli_yuksel(c);
            try { c.cancel(); } catch(e) {}
        } 
        else if (lowerMsg === "saldır" || lowerMsg === "saldir") {
            lanetli_saldir(c);
            try { c.cancel(); } catch(e) {}
        }
    }
}
```

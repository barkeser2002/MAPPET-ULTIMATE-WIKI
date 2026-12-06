# codemankasilma.js — kalanSn() (satır 75)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalanSn(p) {
    var son = 0;
    try { if (SS && SS.has(sureAnahtar(p))) son = Number(SS.getNumber(sureAnahtar(p))); } catch (e0) {}
    if (!(son > 0)) { try { var st = p.getStates(); if (st.has(KAYNAK_CFG.stateAnahtar)) son = Number(st.getNumber(KAYNAK_CFG.stateAnahtar)); } catch (e) {} }
    if (!(son > 0)) return 0;
    var gecen = simdiSn() - son;
    if (gecen < 0 || gecen >= KAYNAK_CFG.beklemeSaniye) return 0;
    return KAYNAK_CFG.beklemeSaniye - gecen;
}
```

# bariskeser_skills.js — bkSend() (satır 2201)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

```javascript
function bkSend(mcPlayer, buffer) {
    var s = bkSky();
    if (!s) return false;
    var chan = s.reg.INSTANCE.getChannel("skychanger_net", s.side.SERVER);
    if (chan == null) return false;
    chan.attr(s.out.FML_MESSAGETARGET).set(s.tgt.PLAYER);
    chan.attr(s.out.FML_MESSAGETARGETARGS).set(mcPlayer);
    chan.writeAndFlush(new s.proxy(buffer, "skychanger_net"));
    return true;
}
```

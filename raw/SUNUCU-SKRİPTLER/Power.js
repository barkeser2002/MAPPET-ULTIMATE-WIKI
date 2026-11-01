function main(c)
{
    var p = c.getSubject();

    if (p.getName() !== "Sylox") return;

    var s = p.getStates();

    s.setString("cps_active", "1");
    s.setString("cps_clicks", "0");
    s.setString("cps_time", "10");

    var ui = mappet.createUI(c, "handler").background().notClosable();

    var panel = ui.graphics().id("panel");
    var click = ui.click().id("click");

    panel.rxy(0.5, 0.5).wh(320, 220).anchor(0.5);
    click.rxy(0.5, 0.5).wh(120, 60).anchor(0.5).updateDelay(0);

    panel.rect(0, 0, 320, 220, 0xff101018);

    panel.text("GÜÇ TESTİ", 160, 15, 0xffffffff, 0.7, 0.0);

    panel.text("Vuruş Gücü: 0", 160, 45, 0xffff4444, 0.6, 0.0);
    panel.text("Süre: 10", 160, 70, 0xffffffff, 0.5, 0.0);

    panel.rect(100, 100, 120, 60, 0xffcc2222);
    panel.text("VURUŞ", 160, 130, 0xffffffff, 0.6, 0.0);

    p.openUI(ui);

    tick(c);
}

function tick(c)
{
    c.scheduleScript(20, function(c)
    {
        var s = c.getSubject().getStates();

        if (s.getString("cps_active") !== "1") return;

        var time = parseInt(s.getString("cps_time")) - 1;

        s.setString("cps_time", "" + time);

        updateUI(c);

        if (time <= 0)
        {
            finish(c);
            return;
        }

        tick(c);
    });
}

function handler(c)
{
    var ui = c.getSubject().getUIContext();

    if (!ui || ui.isClosed()) return;

    if (ui.getLast() !== "click") return;

    var s = c.getSubject().getStates();

    if (s.getString("cps_active") !== "1") return;

    var clicks = parseInt(s.getString("cps_clicks")) + 1;

    s.setString("cps_clicks", "" + clicks);

    updateUI(c);
}

function updateUI(c)
{
    var ui = c.getSubject().getUIContext();

    if (!ui || ui.isClosed()) return;

    var s = c.getSubject().getStates();

    var clicks = parseInt(s.getString("cps_clicks"));
    var time = parseInt(s.getString("cps_time"));

    var vurusGucu = clicks / (10 - time + 0.0001);

    var panel = ui.get("panel");

    panel.removeAll();

    panel.rect(0, 0, 320, 220, 0xff101018);

    panel.text("GÜÇ TESTİ", 160, 15, 0xffffffff, 0.7, 0.0);

    panel.text("Vuruş Gücü: " + vurusGucu.toFixed(1), 160, 45, 0xffff4444, 0.6, 0.0);

    panel.text("Süre: " + time, 160, 70, 0xffffffff, 0.5, 0.0);

    panel.rect(100, 100, 120, 60, 0xffcc2222);

    panel.text("VURUŞ", 160, 130, 0xffffffff, 0.6, 0.0);
}

function finish(c)
{
    var p = c.getSubject();

    if (p.getName() !== "Ezoic") return;

    var s = p.getStates();

    var clicks = parseInt(s.getString("cps_clicks"));
    var vurusGucu = clicks / 10;

    s.setString("cps_active", "0");

    p.closeUI();

    p.sendTitleDurations(10, 60, 20);
    p.sendTitle("§aGÜÇ TESTİ BİTTİ");
    p.sendSubtitle("§7Vuruş: " + clicks + " §f| §aVuruş Gücü: " + vurusGucu.toFixed(2));
}
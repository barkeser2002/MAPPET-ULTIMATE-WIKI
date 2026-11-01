function main(c)
{
    var player = c.getSubject();
    var target = player.rayTrace(40);

    if (target == null) return;
    if (target.entity == null) return;

    c.executeCommand("/mp event trigger " + target.entity.getName() + " farawayekran");
}
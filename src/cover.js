(function () {
  var canvas = document.getElementById("cover");
  var ctx = canvas.getContext("2d");

  function paint() {
    if (Chalk.lamps.length + Chalk.rooks.length !== 22) {
      throw new Error("the cover needs both squads, 22 players");
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    Chalk.drawGround(ctx);
    Chalk.drawThread(ctx);
    Chalk.drawPlayers(ctx);
    Chalk.drawBall(ctx);
    Chalk.drawHud(ctx);
    document.body.setAttribute("data-ready", "1");
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(paint);
  } else {
    paint();
  }
})();

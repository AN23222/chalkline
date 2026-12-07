Chalk.drawThread = function (ctx) {
  var links = Chalk.thread;
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  var i;
  for (i = 0; i < links.length; i++) {
    var p = Chalk.project(links[i].nx, links[i].ny);
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  }
  ctx.strokeStyle = "rgba(127, 231, 255, 0.35)";
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.strokeStyle = Chalk.chalk;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
  for (i = 0; i < links.length; i++) {
    var joint = Chalk.project(links[i].nx, links[i].ny);
    ctx.fillStyle = Chalk.white;
    ctx.beginPath();
    ctx.arc(joint.x, joint.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
};

Chalk.drawPlayers = function (ctx) {
  var all = [];
  var i;
  for (i = 0; i < Chalk.lamps.length; i++) all.push({ player: Chalk.lamps[i], team: "lamps" });
  for (i = 0; i < Chalk.rooks.length; i++) all.push({ player: Chalk.rooks[i], team: "rooks" });
  all.sort(function (a, b) { return b.player.ny - a.player.ny; });
  for (i = 0; i < all.length; i++) drawOne(ctx, all[i].player, all[i].team);
};

function drawOne(ctx, player, team) {
  var p = Chalk.project(player.nx, player.ny);
  var s = p.scale;
  var x = p.x;
  var y = p.y;
  var shirt = team === "lamps" ? Chalk.amber : Chalk.white;
  var shorts = team === "lamps" ? Chalk.navy : Chalk.crimson;
  var socks = shirt;
  if (player.keeper && team === "lamps") {
    shirt = Chalk.navy;
    shorts = Chalk.amber;
    socks = Chalk.amber;
  }
  if (player.keeper && team === "rooks") {
    shirt = Chalk.crimson;
    shorts = Chalk.white;
    socks = Chalk.white;
  }
  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 12 * s, 4.5 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = socks;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 3.2 * s, y - 8 * s);
  ctx.lineTo(x - 6 * s, y);
  ctx.moveTo(x + 3.2 * s, y - 8 * s);
  ctx.lineTo(x + 6.2 * s, y + 1);
  ctx.stroke();
  ctx.fillStyle = shorts;
  Chalk.roundRect(ctx, x - 7 * s, y - 16 * s, 14 * s, 8 * s, 2 * s);
  ctx.fill();
  ctx.fillStyle = shirt;
  Chalk.roundRect(ctx, x - 8.5 * s, y - 29 * s, 17 * s, 14 * s, 3 * s);
  ctx.fill();
  ctx.fillStyle = team === "lamps" ? Chalk.navyDeep : Chalk.crimson;
  if (player.keeper) ctx.fillStyle = Chalk.amber;
  ctx.fillRect(x - 8.5 * s, y - 29 * s, 17 * s, 2.6 * s);
  ctx.fillStyle = Chalk.skin[player.skin];
  ctx.beginPath();
  ctx.arc(x, y - 35 * s, 5.4 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = Chalk.hair[player.hair];
  ctx.beginPath();
  ctx.arc(x, y - 37 * s, 5.4 * s, Math.PI, Math.PI * 2);
  ctx.fill();
  if (player.tired) {
    ctx.strokeStyle = Chalk.crimson;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 10 * s, y - 8 * s);
    ctx.lineTo(x + 12 * s, y - 4 * s);
    ctx.stroke();
  }
  ctx.restore();
}

Chalk.drawBall = function (ctx) {
  var p = Chalk.project(Chalk.ball.nx, Chalk.ball.ny);
  var r = 7 * p.scale + 3;
  ctx.save();
  ctx.fillStyle = "rgba(127, 231, 255, 0.35)";
  ctx.beginPath();
  ctx.arc(p.x, p.y, r + 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = Chalk.white;
  ctx.beginPath();
  ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = Chalk.navyDeep;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(p.x, p.y - r * 0.15, r * 0.42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(p.x - r, p.y);
  ctx.lineTo(p.x + r, p.y);
  ctx.moveTo(p.x, p.y - r);
  ctx.lineTo(p.x, p.y + r);
  ctx.stroke();
  ctx.restore();
};

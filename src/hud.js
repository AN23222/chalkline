Chalk.drawHud = function (ctx) {
  drawTop(ctx);
  drawTags(ctx);
  drawBanner(ctx);
  drawBottom(ctx);
};

function drawTop(ctx) {
  ctx.fillStyle = Chalk.navyDeep;
  ctx.fillRect(0, 0, 1024, 84);
  ctx.fillStyle = Chalk.chalk;
  ctx.fillRect(0, 82, 1024, 2);
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "left";
  ctx.font = Chalk.font(20, 800);
  ctx.fillStyle = Chalk.chalk;
  ctx.fillText("CHALKLINE", 22, 32);
  ctx.font = Chalk.font(16, 700);
  ctx.fillStyle = Chalk.white;
  ctx.fillText("HARBOUR LEAGUE", 22, 52);
  ctx.fillStyle = Chalk.amber;
  ctx.fillText("GASWORKS GROUND", 22, 72);
  var scoreY = 58;
  ctx.textAlign = "left";
  ctx.font = Chalk.font(48, 800);
  var lamps = "LAMPS";
  var mid = " 1-1 ";
  var rooks = "ROOKS";
  var lw = ctx.measureText(lamps).width;
  var mw = ctx.measureText(mid).width;
  var rw = ctx.measureText(rooks).width;
  var total = lw + mw + rw;
  var x = (1024 - total) / 2;
  ctx.fillStyle = Chalk.amber;
  ctx.fillText(lamps, x, scoreY);
  ctx.fillStyle = Chalk.white;
  ctx.fillText(mid, x + lw, scoreY);
  ctx.fillStyle = Chalk.crimson;
  ctx.fillText(rooks, x + lw + mw, scoreY);
  ctx.textAlign = "right";
  ctx.font = Chalk.font(22, 700);
  ctx.fillStyle = Chalk.chalk;
  ctx.fillText("78:14 · 2ND HALF", 1002, 54);
}

function drawTags(ctx) {
  var sorrel = find(Chalk.lamps, "Sorrel Vane");
  var brick = find(Chalk.rooks, "Brick Mallory");
  var s = Chalk.project(sorrel.nx, sorrel.ny);
  var b = Chalk.project(brick.nx, brick.ny);
  tag(ctx, "SORREL VANE · OFF HER LINE 6 m", s.x, s.y - 36 * s.scale, s.x + 28, s.y - 58);
  tag(ctx, "BRICK MALLORY · LUNGS 18% · CAN'T PRESS", b.x, b.y - 30 * b.scale, b.x - 360, b.y - 46);
}

function find(list, name) {
  var i;
  for (i = 0; i < list.length; i++) {
    if (list[i].name === name) return list[i];
  }
  return list[0];
}

function tag(ctx, text, ax, ay, x, y) {
  ctx.font = Chalk.font(16, 700);
  var w = ctx.measureText(text).width + 16;
  var h = 26;
  ctx.strokeStyle = Chalk.chalk;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(x + 8, y + h / 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(7, 20, 34, 0.92)";
  Chalk.roundRect(ctx, x, y, w, h, 4);
  ctx.fill();
  ctx.strokeStyle = Chalk.chalk;
  ctx.stroke();
  ctx.fillStyle = Chalk.white;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 8, y + h / 2 + 1);
}

function drawBanner(ctx) {
  var text = "4-LINK THREAD · SHOT x1.8";
  ctx.font = Chalk.font(18, 800);
  var w = ctx.measureText(text).width + 28;
  var h = 34;
  var x = 620;
  var y = 158;
  ctx.fillStyle = Chalk.amber;
  ctx.fillRect(x, y, 8, h);
  ctx.fillStyle = "rgba(7, 20, 34, 0.94)";
  ctx.fillRect(x + 8, y, w - 8, h);
  ctx.strokeStyle = Chalk.chalk;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = Chalk.chalk;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + 16, y + h / 2 + 1);
}

function drawBottom(ctx) {
  ctx.fillStyle = Chalk.navyDeep;
  ctx.fillRect(0, 524, 1024, 116);
  ctx.fillStyle = Chalk.chalk;
  ctx.fillRect(0, 524, 1024, 2);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.font = Chalk.font(16, 800);
  ctx.fillStyle = Chalk.chalk;
  ctx.fillText("THREAD", 24, 556);
  ctx.strokeStyle = Chalk.chalk;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, 582);
  ctx.lineTo(196, 582);
  ctx.stroke();
  var pip;
  for (pip = 0; pip < 4; pip++) {
    ctx.fillStyle = Chalk.chalk;
    ctx.beginPath();
    ctx.arc(40 + pip * 52, 582, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = Chalk.white;
  ctx.fillText("LUNGS", 280, 556);
  ctx.fillStyle = "#143044";
  Chalk.roundRect(ctx, 360, 568, 220, 18, 4);
  ctx.fill();
  ctx.fillStyle = Chalk.crimson;
  Chalk.roundRect(ctx, 360, 568, 220 * 0.18, 18, 4);
  ctx.fill();
  ctx.fillStyle = Chalk.white;
  ctx.font = Chalk.font(16, 700);
  ctx.fillText("18%", 590, 582);
  ctx.fillStyle = Chalk.chalk;
  ctx.font = Chalk.font(16, 800);
  ctx.fillText("MAP", 700, 556);
  drawMap(ctx, 760, 544, 150, 68);
  ctx.font = Chalk.font(16, 700);
  ctx.fillStyle = Chalk.chalk;
  ctx.textAlign = "center";
  ctx.fillText("WASD MOVE · J PASS · K SHOOT · Q PRESS", 512, 628);
}

function drawMap(ctx, x, y, w, h) {
  ctx.fillStyle = "#14381C";
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = Chalk.chalk;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.beginPath();
  ctx.moveTo(x, y + h / 2);
  ctx.lineTo(x + w, y + h / 2);
  ctx.stroke();
  var i;
  function blot(nx, ny, color, radius) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x + ((nx + 1) / 2) * w, y + (1 - ny) * h, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  for (i = 0; i < Chalk.lamps.length; i++) blot(Chalk.lamps[i].nx, Chalk.lamps[i].ny, Chalk.amber, 3);
  for (i = 0; i < Chalk.rooks.length; i++) blot(Chalk.rooks[i].nx, Chalk.rooks[i].ny, Chalk.white, 3);
  ctx.strokeStyle = Chalk.chalk;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i < Chalk.thread.length; i++) {
    var mx = x + ((Chalk.thread[i].nx + 1) / 2) * w;
    var my = y + (1 - Chalk.thread[i].ny) * h;
    if (i === 0) ctx.moveTo(mx, my);
    else ctx.lineTo(mx, my);
  }
  ctx.stroke();
  blot(Chalk.ball.nx, Chalk.ball.ny, Chalk.chalk, 3.5);
}

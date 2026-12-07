Chalk.drawGround = function (ctx) {
  drawSky(ctx);
  drawWorks(ctx);
  drawApron(ctx);
  drawPitch(ctx);
  drawMarkings(ctx);
  drawGoal(ctx, 0, 1);
  drawGoal(ctx, 1, -1);
  drawLamps(ctx);
};

function drawSky(ctx) {
  var sky = ctx.createLinearGradient(0, 0, 0, 520);
  sky.addColorStop(0, "#06101C");
  sky.addColorStop(0.55, Chalk.navy);
  sky.addColorStop(1, "#12304A");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = "#D6E4F0";
  var stars = [[80, 96], [140, 70], [210, 108], [860, 78], [930, 104], [760, 64], [480, 58], [620, 96]];
  var i;
  for (i = 0; i < stars.length; i++) {
    ctx.fillRect(stars[i][0], stars[i][1], 2, 2);
  }
}

function drawWorks(ctx) {
  ctx.fillStyle = "#081624";
  ctx.beginPath();
  ctx.arc(118, 108, 46, Math.PI, 0);
  ctx.lineTo(164, 132);
  ctx.lineTo(72, 132);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#16344C";
  ctx.lineWidth = 2;
  ctx.beginPath();
  var rib;
  for (rib = 0; rib < 5; rib++) {
    var rx = 80 + rib * 19;
    ctx.moveTo(rx, 132);
    ctx.lineTo(rx, 108 - Math.sin((rib + 0.5) / 5 * Math.PI) * 28);
  }
  ctx.stroke();
  ctx.fillStyle = "#081624";
  ctx.fillRect(230, 108, 18, 28);
  ctx.fillRect(248, 118, 120, 18);
  ctx.fillRect(400, 104, 70, 32);
  ctx.fillRect(500, 112, 160, 22);
  ctx.fillRect(690, 96, 12, 40);
  ctx.fillStyle = Chalk.amber;
  var windows = [[268, 122], [296, 122], [324, 122], [416, 114], [440, 114], [520, 116], [556, 116], [592, 116], [628, 116]];
  var w;
  for (w = 0; w < windows.length; w++) {
    ctx.fillRect(windows[w][0], windows[w][1], 8, 6);
  }
  ctx.strokeStyle = "#081624";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(900, 134);
  ctx.lineTo(900, 62);
  ctx.lineTo(990, 96);
  ctx.moveTo(900, 96);
  ctx.lineTo(848, 96);
  ctx.stroke();
}

function drawApron(ctx) {
  ctx.fillStyle = "#10283A";
  ctx.beginPath();
  Chalk.moveWorld(ctx, -1.18, -0.02);
  Chalk.lineWorld(ctx, 1.18, -0.02);
  Chalk.lineWorld(ctx, 1.18, 1.04);
  Chalk.lineWorld(ctx, -1.18, 1.04);
  ctx.closePath();
  ctx.fill();
}

function drawPitch(ctx) {
  ctx.beginPath();
  Chalk.moveWorld(ctx, -1, 0);
  Chalk.lineWorld(ctx, 1, 0);
  Chalk.lineWorld(ctx, 1, 1);
  Chalk.lineWorld(ctx, -1, 1);
  ctx.closePath();
  ctx.fillStyle = Chalk.pitch;
  ctx.fill();
  ctx.save();
  ctx.clip();
  var band;
  for (band = 0; band < 10; band++) {
    var y0 = band / 10;
    var y1 = (band + 1) / 10;
    ctx.beginPath();
    Chalk.moveWorld(ctx, -1, y0);
    Chalk.lineWorld(ctx, 1, y0);
    Chalk.lineWorld(ctx, 1, y1);
    Chalk.lineWorld(ctx, -1, y1);
    ctx.closePath();
    ctx.fillStyle = band % 2 === 0 ? Chalk.pitchDark : Chalk.pitchLite;
    ctx.fill();
  }
  ctx.restore();
}

function drawMarkings(ctx) {
  Chalk.strokeChalk(ctx, 2, function () {
    Chalk.moveWorld(ctx, -1, 0);
    Chalk.lineWorld(ctx, 1, 0);
    Chalk.lineWorld(ctx, 1, 1);
    Chalk.lineWorld(ctx, -1, 1);
    ctx.closePath();
    Chalk.moveWorld(ctx, -1, 0.5);
    Chalk.lineWorld(ctx, 1, 0.5);
    Chalk.arcWorld(ctx, 0, 0.5, 0.27, 0.087, 0, Math.PI * 2);
    box(ctx, 0, 0.157, 0.30);
    box(ctx, 1, 0.843, 0.30);
    box(ctx, 0, 0.052, 0.135);
    box(ctx, 1, 0.948, 0.135);
    Chalk.arcWorld(ctx, 0, 0.105, 0.27, 0.087, 0.55, Math.PI - 0.55);
    Chalk.arcWorld(ctx, 0, 0.895, 0.27, 0.087, Math.PI + 0.55, Math.PI * 2 - 0.55);
    Chalk.arcWorld(ctx, -1, 0, 0.05, 0.016, 0, Math.PI / 2);
    Chalk.arcWorld(ctx, 1, 0, 0.05, 0.016, Math.PI / 2, Math.PI);
    Chalk.arcWorld(ctx, -1, 1, 0.05, 0.016, -Math.PI / 2, 0);
    Chalk.arcWorld(ctx, 1, 1, 0.05, 0.016, Math.PI, Math.PI * 1.5);
  });
  dot(ctx, 0, 0.5);
  dot(ctx, 0, 0.105);
  dot(ctx, 0, 0.895);
}

function box(ctx, goalNy, endNy, half) {
  Chalk.moveWorld(ctx, -half, goalNy);
  Chalk.lineWorld(ctx, -half, endNy);
  Chalk.lineWorld(ctx, half, endNy);
  Chalk.lineWorld(ctx, half, goalNy);
}

function dot(ctx, nx, ny) {
  var p = Chalk.project(nx, ny);
  ctx.save();
  ctx.fillStyle = Chalk.chalk;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 3.2 * p.scale + 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawGoal(ctx, ny, outward) {
  var left = Chalk.project(-0.14, ny);
  var right = Chalk.project(0.14, ny);
  var s = left.scale;
  var rise = 64 * s;
  var depth = 26 * s;
  var flare = 10 * s * outward;
  var topL = { x: left.x, y: left.y - rise };
  var topR = { x: right.x, y: right.y - rise };
  var backL = { x: left.x - flare, y: left.y + depth * outward };
  var backR = { x: right.x + flare, y: right.y + depth * outward };
  var backTLx = topL.x - flare * 0.7;
  var backTLy = topL.y + depth * 0.45 * outward;
  var backTRx = topR.x + flare * 0.7;
  var backTRy = topR.y + depth * 0.45 * outward;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(left.x, left.y);
  ctx.lineTo(right.x, right.y);
  ctx.lineTo(backR.x, backR.y);
  ctx.lineTo(backL.x, backL.y);
  ctx.closePath();
  ctx.fillStyle = "rgba(8, 20, 32, 0.45)";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(topL.x, topL.y);
  ctx.lineTo(topR.x, topR.y);
  ctx.lineTo(backTRx, backTRy);
  ctx.lineTo(backTLx, backTLy);
  ctx.closePath();
  ctx.fillStyle = "rgba(127, 231, 255, 0.08)";
  ctx.fill();
  ctx.strokeStyle = "rgba(244, 241, 232, 0.45)";
  ctx.lineWidth = 1.25;
  var cords = 6;
  var c;
  for (c = 1; c < cords; c++) {
    var t = c / cords;
    ctx.beginPath();
    ctx.moveTo(left.x + (right.x - left.x) * t, left.y + (right.y - left.y) * t);
    ctx.lineTo(backL.x + (backR.x - backL.x) * t, backL.y + (backR.y - backL.y) * t);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(topL.x + (left.x - topL.x) * t, topL.y + (left.y - topL.y) * t);
    ctx.lineTo(backTLx + (backL.x - backTLx) * t, backTLy + (backL.y - backTLy) * t);
    ctx.moveTo(topR.x + (right.x - topR.x) * t, topR.y + (right.y - topR.y) * t);
    ctx.lineTo(backTRx + (backR.x - backTRx) * t, backTRy + (backR.y - backTRy) * t);
    ctx.stroke();
  }
  ctx.strokeStyle = Chalk.white;
  ctx.lineWidth = 4 * s + 1.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(left.x, left.y);
  ctx.lineTo(topL.x, topL.y);
  ctx.lineTo(topR.x, topR.y);
  ctx.lineTo(right.x, right.y);
  ctx.stroke();
  ctx.restore();
}

function drawLamps(ctx) {
  var posts = [
    { x: 78, y: 430, h: 150 },
    { x: 946, y: 430, h: 150 },
    { x: 248, y: 168, h: 78 },
    { x: 990, y: 210, h: 96 }
  ];
  var i;
  for (i = 0; i < posts.length; i++) {
    var lamp = posts[i];
    var glow = ctx.createRadialGradient(lamp.x, lamp.y - lamp.h, 4, lamp.x, lamp.y - lamp.h, 90);
    glow.addColorStop(0, "rgba(255, 176, 0, 0.55)");
    glow.addColorStop(1, "rgba(255, 176, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lamp.x, lamp.y - lamp.h, 90, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1C3044";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(lamp.x, lamp.y);
    ctx.lineTo(lamp.x, lamp.y - lamp.h);
    ctx.stroke();
    ctx.fillStyle = Chalk.amber;
    ctx.beginPath();
    ctx.arc(lamp.x, lamp.y - lamp.h, 8, 0, Math.PI * 2);
    ctx.fill();
  }
}

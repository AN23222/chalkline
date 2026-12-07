Chalk.view = {
  cx: 512,
  farY: 136,
  nearY: 492,
  farHalf: 176,
  nearHalf: 392
};

Chalk.project = function (nx, ny) {
  var span = Chalk.view.nearY - Chalk.view.farY;
  var y = Chalk.view.nearY - ny * span;
  var half = Chalk.view.nearHalf + (Chalk.view.farHalf - Chalk.view.nearHalf) * ny;
  return {
    x: Chalk.view.cx + nx * half,
    y: y,
    scale: 1 - ny * 0.48
  };
};

Chalk.moveWorld = function (ctx, nx, ny) {
  var p = Chalk.project(nx, ny);
  ctx.moveTo(p.x, p.y);
};

Chalk.lineWorld = function (ctx, nx, ny) {
  var p = Chalk.project(nx, ny);
  ctx.lineTo(p.x, p.y);
};

Chalk.arcWorld = function (ctx, cx, cy, rx, ry, a0, a1) {
  var steps = 24;
  var i;
  for (i = 0; i <= steps; i++) {
    var a = a0 + (a1 - a0) * (i / steps);
    var nx = cx + Math.cos(a) * rx;
    var ny = cy + Math.sin(a) * ry;
    if (i === 0) Chalk.moveWorld(ctx, nx, ny);
    else Chalk.lineWorld(ctx, nx, ny);
  }
};

Chalk.strokeChalk = function (ctx, width, build) {
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  build();
  ctx.strokeStyle = "rgba(127, 231, 255, 0.32)";
  ctx.lineWidth = width + 4;
  ctx.stroke();
  ctx.strokeStyle = Chalk.chalk;
  ctx.lineWidth = width;
  ctx.stroke();
  ctx.restore();
};

Chalk.roundRect = function (ctx, x, y, w, h, r) {
  var rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
};

Chalk.font = function (px, weight) {
  var size = px < 16 ? 16 : px;
  return (weight || 700) + " " + size + "px Inter, Liberation Sans, sans-serif";
};

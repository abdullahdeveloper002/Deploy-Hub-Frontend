// Draws the course certificate as a picture (PNG) and hands it to the browser to
// save. All on this device: nothing is sent anywhere.

const W = 1600;
const H = 1131; // A4 landscape

// Shrinks the font until `text` fits in `width`.
function fit(ctx, text, width, size, weight, family) {
  let px = size;
  do {
    ctx.font = `${weight} ${px}px ${family}`;
    px -= 2;
  } while (ctx.measureText(text).width > width && px > 24);
}

export function drawCertificate({ name, course, date, brand, labels }) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const family = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = brand;
  ctx.lineWidth = 10;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.lineWidth = 2;
  ctx.strokeRect(62, 62, W - 124, H - 124);

  ctx.fillStyle = brand;
  ctx.font = `700 40px ${family}`;
  ctx.fillText("Learning Hub", W / 2, 190);

  ctx.fillStyle = "#161b18";
  ctx.font = `600 82px ${family}`;
  ctx.fillText(labels.heading, W / 2, 360);

  ctx.fillStyle = "#47524c";
  ctx.font = `400 36px ${family}`;
  ctx.fillText(labels.certifies, W / 2, 470);

  ctx.fillStyle = brand;
  fit(ctx, name, W - 300, 110, 700, family);
  ctx.fillText(name, W / 2, 620);
  ctx.fillStyle = "#cfd8d2";
  ctx.fillRect(W / 2 - 360, 660, 720, 3);

  ctx.fillStyle = "#47524c";
  fit(ctx, labels.completed, W - 300, 40, 400, family);
  ctx.fillText(labels.completed, W / 2, 760);

  ctx.fillStyle = "#5f6a64";
  ctx.font = `400 32px ${family}`;
  ctx.fillText(labels.date, W / 2, 900);

  // A round seal with a tick.
  ctx.fillStyle = brand;
  ctx.beginPath();
  ctx.arc(W / 2, 990, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(W / 2 - 18, 992);
  ctx.lineTo(W / 2 - 4, 1006);
  ctx.lineTo(W / 2 + 22, 976);
  ctx.stroke();

  return canvas;
}

export function downloadCanvas(canvas, filename) {
  canvas.toBlob((blob) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, "image/png");
}

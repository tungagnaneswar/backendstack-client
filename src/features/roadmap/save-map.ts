import { phases, steps } from "./guide";

// Draw at twice the layout resolution so small text stays legible in print.
export function saveMap(done: string[]) {
  const canvas = document.createElement("canvas");
  canvas.width = 3600;
  canvas.height = 1940;
  const pen = canvas.getContext("2d");
  if (!pen) throw new Error("Canvas unavailable");
  pen.scale(2, 2);
  const ink = "#10382f";
  const paper = "#fffdf6";
  const colors = ["#bbefd5", "#ffe0a0", "#bfe6fa", "#e2d6ff", "#ffd0ba"];

  function box(x: number, y: number, w: number, h: number, fill: string, border = fill) {
    pen!.beginPath();
    pen!.roundRect(x, y, w, h, 18);
    pen!.fillStyle = fill;
    pen!.fill();
    pen!.strokeStyle = border;
    pen!.lineWidth = 2;
    pen!.stroke();
  }
  function label(text: string, x: number, y: number, size: number, color = ink, weight = 600, width = 288) {
    pen!.fillStyle = color;
    pen!.font = weight + " " + size + "px 'DM Sans Variable', sans-serif";
    pen!.fillText(text, x, y, width);
  }

  pen.fillStyle = paper;
  pen.fillRect(0, 0, 1800, 970);
  label("Java backend roadmap", 48, 80, 54, ink, 750, 980);
  label("Work down each column, then move right. Check off a step when you can demonstrate the task.", 50, 127, 23, ink, 480, 1310);
  label("BackendStack", 1510, 76, 32);
  label(done.length + " / " + steps.length + " steps done", 1510, 112, 21);
  phases.forEach((phase, i) => {
    const x = 48 + i * 346;
    const color = colors[i];
    const group = steps.filter(step => step.phase === phase);
    box(x, 173, 320, 92, color, ink);
    label("0" + (i + 1) + "   /   " + phase.level, x + 16, 205, 16);
    label(phase.name, x + 16, 241, 25, ink, 750);
    group.forEach((step, j) => {
      const y = 291 + j * 120;
      const complete = done.includes(step.id);
      pen.fillStyle = ink;
      pen.fillRect(x + 36, y - 26, 2, 26);
      box(x, y, 320, 94, complete ? ink : "#ffffff", "#7ba292");
      const number = String(steps.indexOf(step) + 1).padStart(2, "0");
      label((complete ? "✓ " : "") + number + "   " + step.title, x + 16, y + 37, 20, complete ? paper : ink, 720);
      label(step.topics, x + 16, y + 69, 17, complete ? color : "#435b52", 480);
    });
  });
  label("Project   /   Build a reservation API, add a policy assistant and defend your design in a mock interview.", 50, 935, 22, ink, 600, 1430);
  const link = document.createElement("a");
  link.download = "backendstack-java-roadmap.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

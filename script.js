// Auto-update the copyright year — small, honest touch.
document.getElementById("year").textContent = new Date().getFullYear();

/* =========================================================
   DINO DOT-GRID BACKGROUND
   Vanilla JS + Canvas — no React/library needed.

   HOW THIS WORKS, IN PLAIN TERMS:
   1. DINO_SHAPE below is a pre-computed grid of (col, row) positions
      that form a dinosaur silhouette. This was generated once, offline,
      by sampling a dinosaur image on a 64x36 grid and keeping only the
      grid cells that fell on the dark (dinosaur) part of the image —
      the browser never loads that image, it just draws dots.
   2. On every animation frame, we loop through each dot's home position.
      If the mouse is near a dot, we push that dot away from the cursor
      (like the reference site's "shock" effect). If the mouse moves
      away, the dot eases back to its original spot.
   3. Mouse position is tracked on the whole page (not the canvas itself),
      because the canvas sits BEHIND the hero text/code-window
      (pointer-events: none), so it never blocks clicks or text selection.
========================================================= */
const DINO_SHAPE = {"cols":64,"rows":36,"points":[[34,0],[35,0],[36,0],[37,0],[38,0],[39,0],[40,0],[41,0],[42,0],[43,0],[44,0],[45,0],[46,0],[34,1],[35,1],[36,1],[37,1],[38,1],[39,1],[40,1],[41,1],[42,1],[43,1],[44,1],[45,1],[46,1],[32,2],[33,2],[34,2],[35,2],[36,2],[37,2],[38,2],[39,2],[40,2],[41,2],[42,2],[43,2],[44,2],[45,2],[46,2],[47,2],[48,2],[32,3],[33,3],[34,3],[37,3],[38,3],[39,3],[40,3],[41,3],[42,3],[43,3],[44,3],[45,3],[46,3],[47,3],[48,3],[32,4],[33,4],[34,4],[35,4],[36,4],[37,4],[38,4],[39,4],[40,4],[41,4],[42,4],[43,4],[44,4],[45,4],[46,4],[47,4],[48,4],[32,5],[33,5],[34,5],[35,5],[36,5],[37,5],[38,5],[39,5],[40,5],[41,5],[42,5],[43,5],[44,5],[45,5],[46,5],[47,5],[48,5],[32,6],[33,6],[34,6],[35,6],[36,6],[37,6],[38,6],[39,6],[40,6],[41,6],[42,6],[43,6],[44,6],[45,6],[46,6],[47,6],[48,6],[32,7],[33,7],[34,7],[35,7],[36,7],[37,7],[38,7],[39,7],[40,7],[41,7],[42,7],[43,7],[44,7],[45,7],[46,7],[47,7],[48,7],[32,8],[33,8],[34,8],[35,8],[36,8],[37,8],[38,8],[39,8],[40,8],[41,8],[42,8],[43,8],[44,8],[45,8],[46,8],[47,8],[48,8],[32,9],[33,9],[34,9],[35,9],[36,9],[37,9],[38,9],[39,9],[32,10],[33,10],[34,10],[35,10],[36,10],[37,10],[38,10],[39,10],[32,11],[33,11],[34,11],[35,11],[36,11],[37,11],[38,11],[39,11],[40,11],[41,11],[42,11],[43,11],[44,11],[32,12],[33,12],[34,12],[35,12],[36,12],[37,12],[38,12],[39,12],[40,12],[41,12],[42,12],[43,12],[44,12],[15,13],[16,13],[30,13],[31,13],[32,13],[33,13],[34,13],[35,13],[36,13],[37,13],[38,13],[15,14],[16,14],[28,14],[29,14],[30,14],[31,14],[32,14],[33,14],[34,14],[35,14],[36,14],[37,14],[38,14],[15,15],[16,15],[28,15],[29,15],[30,15],[31,15],[32,15],[33,15],[34,15],[35,15],[36,15],[37,15],[38,15],[15,16],[16,16],[17,16],[18,16],[25,16],[26,16],[27,16],[28,16],[29,16],[30,16],[31,16],[32,16],[33,16],[34,16],[35,16],[36,16],[37,16],[38,16],[39,16],[40,16],[41,16],[15,17],[16,17],[17,17],[18,17],[25,17],[26,17],[27,17],[28,17],[29,17],[30,17],[31,17],[32,17],[33,17],[34,17],[35,17],[36,17],[37,17],[38,17],[39,17],[40,17],[41,17],[15,18],[16,18],[17,18],[18,18],[19,18],[24,18],[25,18],[26,18],[27,18],[28,18],[29,18],[30,18],[31,18],[32,18],[33,18],[34,18],[35,18],[36,18],[37,18],[38,18],[40,18],[41,18],[15,19],[16,19],[17,19],[18,19],[19,19],[20,19],[21,19],[22,19],[23,19],[24,19],[25,19],[26,19],[27,19],[28,19],[29,19],[30,19],[31,19],[32,19],[33,19],[34,19],[35,19],[36,19],[37,19],[38,19],[15,20],[16,20],[17,20],[18,20],[19,20],[20,20],[21,20],[22,20],[23,20],[24,20],[25,20],[26,20],[27,20],[28,20],[29,20],[30,20],[31,20],[32,20],[33,20],[34,20],[35,20],[36,20],[37,20],[38,20],[15,21],[16,21],[17,21],[18,21],[19,21],[20,21],[21,21],[22,21],[23,21],[24,21],[25,21],[26,21],[27,21],[28,21],[29,21],[30,21],[31,21],[32,21],[33,21],[34,21],[35,21],[36,21],[37,21],[38,21],[15,22],[16,22],[17,22],[18,22],[19,22],[20,22],[21,22],[22,22],[23,22],[24,22],[25,22],[26,22],[27,22],[28,22],[29,22],[30,22],[31,22],[32,22],[33,22],[34,22],[35,22],[36,22],[37,22],[38,22],[17,23],[18,23],[19,23],[20,23],[21,23],[22,23],[23,23],[24,23],[25,23],[26,23],[27,23],[28,23],[29,23],[30,23],[31,23],[32,23],[33,23],[34,23],[35,23],[36,23],[19,24],[20,24],[21,24],[22,24],[23,24],[24,24],[25,24],[26,24],[27,24],[28,24],[29,24],[30,24],[31,24],[32,24],[33,24],[34,24],[35,24],[36,24],[19,25],[20,25],[21,25],[22,25],[23,25],[24,25],[25,25],[26,25],[27,25],[28,25],[29,25],[30,25],[31,25],[32,25],[33,25],[34,25],[35,25],[36,25],[20,26],[21,26],[22,26],[23,26],[24,26],[25,26],[26,26],[27,26],[28,26],[29,26],[30,26],[31,26],[32,26],[33,26],[34,26],[20,27],[21,27],[22,27],[23,27],[24,27],[25,27],[26,27],[27,27],[28,27],[29,27],[30,27],[31,27],[32,27],[33,27],[34,27],[22,28],[23,28],[24,28],[25,28],[26,28],[27,28],[28,28],[29,28],[30,28],[31,28],[32,28],[33,28],[24,29],[25,29],[26,29],[27,29],[28,29],[30,29],[31,29],[32,29],[33,29],[24,30],[25,30],[26,30],[27,30],[28,30],[30,30],[31,30],[32,30],[33,30],[24,31],[25,31],[26,31],[32,31],[33,31],[24,32],[25,32],[26,32],[32,32],[33,32],[24,33],[32,33],[33,33],[24,34],[25,34],[26,34],[32,34],[33,34],[34,34],[24,35],[25,35],[26,35],[32,35],[33,35],[34,35]]};

(function initDinoCanvas() {
  const canvas = document.getElementById("dino-canvas");
  if (!canvas) return; // safety check in case this script runs on a page without the canvas

  const ctx = canvas.getContext("2d");

  const SPACING = 9;        // pixels between each dot's home position
  const DOT_RADIUS = 1.6;   // resting dot size
  const PROXIMITY = 55;     // how close the mouse needs to be to affect a dot
  const PUSH_STRENGTH = 18; // how far a dot gets pushed away
  const EASE = 0.12;        // how quickly a dot returns home (0-1, higher = snappier)

  let dots = [];
  let mouse = { x: -9999, y: -9999 };
  let dpr = window.devicePixelRatio || 1;

  function buildDots() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const gridPixelWidth = DINO_SHAPE.cols * SPACING;
    const gridPixelHeight = DINO_SHAPE.rows * SPACING;
    const offsetX = (rect.width - gridPixelWidth) / 2;
    const offsetY = (rect.height - gridPixelHeight) / 2;

    dots = DINO_SHAPE.points.map(([col, row]) => {
      const homeX = offsetX + col * SPACING;
      const homeY = offsetY + row * SPACING;
      return { homeX, homeY, x: homeX, y: homeY };
    });
  }

  function animate() {
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);

    for (const dot of dots) {
      // Vector from the mouse to this dot's home position
      const dx = dot.homeX - mouse.x;
      const dy = dot.homeY - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      let targetX = dot.homeX;
      let targetY = dot.homeY;

      if (distance < PROXIMITY) {
        // Push the dot away from the cursor, stronger the closer it is
        const strength = (1 - distance / PROXIMITY) * PUSH_STRENGTH;
        const angle = Math.atan2(dy, dx);
        targetX = dot.homeX + Math.cos(angle) * strength;
        targetY = dot.homeY + Math.sin(angle) * strength;
      }

      // Ease the dot's current position toward its target (spring-back effect)
      dot.x += (targetX - dot.x) * EASE;
      dot.y += (targetY - dot.y) * EASE;

      const radius = distance < PROXIMITY ? DOT_RADIUS * 1.8 : DOT_RADIUS;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = distance < PROXIMITY ? "#00D9C3" : "rgba(0, 217, 195, 0.45)";
      ctx.fill();
    }

    requestAnimationFrame(animate);
  }

  // Mouse position is tracked on the whole document, not the canvas,
  // since the canvas has pointer-events: none (it sits behind the hero content).
  document.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  document.addEventListener("mouseleave", () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  window.addEventListener("resize", buildDots);

  buildDots();
  animate();
})();
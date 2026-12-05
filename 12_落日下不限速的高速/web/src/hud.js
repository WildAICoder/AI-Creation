export class ArHudController {
  constructor() {
    this.root = document.getElementById("ar-hud");
    this.elNavDist = document.getElementById("hud-nav-dist");
    this.elNavRoad = document.getElementById("hud-nav-road");
    this.elSpeed = document.getElementById("hud-speed");
    this.elFill = document.getElementById("hud-speed-fill");
    this.elLimitBadge = document.getElementById("hud-limit-badge");
    this.elGear = document.getElementById("hud-gear-pill");
    this.elDriveMode = document.getElementById("hud-drive-mode");
    this.elTripDist = document.getElementById("hud-trip-dist");
    this.elAdasLayer = document.getElementById("hud-adas-cars");
    this.elAdasEgo = document.getElementById("hud-adas-ego");
    this.elAdasBox = document.getElementById("hud-adas-box");
    this.elImpactBanner = document.getElementById("impact-banner");
    this.elImpactFlash = document.getElementById("impact-flash");

    this.showAdas = true;
    this.showLimit = true;
    this.impactTimer = 0;
  }

  setVisible(vis) {
    this.root.classList.toggle("hidden", !vis);
  }

  setExternalCam(isExternal) {
    this.root.classList.toggle("external-cam", isExternal);
  }

  setOpacity(val) {
    this.root.style.opacity = String(val);
  }

  setAdasVisible(vis) {
    this.showAdas = vis;
    this.elAdasBox.classList.toggle("hidden", !vis);
  }

  setLimitVisible(vis) {
    this.showLimit = vis;
    this.elLimitBadge.classList.toggle("hidden", !vis);
  }

  triggerImpactAlert(speedDeltaKmh, severity = 1.0, hitType = "front_hit") {
    if (this.elImpactBanner) {
      const mag = Math.max(5, Math.round(Math.abs(speedDeltaKmh)));
      if (hitType === "rear_ended" || speedDeltaKmh > 0) {
        this.elImpactBanner.textContent = `⚠ 被后车追尾 · 瞬间前冲 +${mag} km/h`;
      } else if (hitType === "sideswipe") {
        this.elImpactBanner.textContent = `⚠ 侧面剐蹭冲击 · 减速 -${mag} km/h`;
      } else {
        this.elImpactBanner.textContent = `⚠ 碰撞冲击 · 减速 -${mag} km/h`;
      }
      this.elImpactBanner.classList.add("show");
      this.impactTimer = 1.6;
    }
    if (this.elImpactFlash) {
      this.elImpactFlash.style.opacity = String(Math.min(0.55, 0.16 + severity * 0.18));
      requestAnimationFrame(() => {
        this.elImpactFlash.style.opacity = "0";
      });
    }
  }

  updateTelemetry(speedKmh, egoLatX = 0, egoS = 0, trafficCars = [], dt = 0.016, gearOverride = null) {
    if (this.impactTimer > 0) {
      this.impactTimer -= dt;
      if (this.impactTimer <= 0 && this.elImpactBanner) {
        this.elImpactBanner.classList.remove("show");
      }
    }

    const rounded = Math.max(0, Math.round(speedKmh));
    this.elSpeed.textContent = String(rounded);
    this.elSpeed.classList.toggle("hyper", speedKmh >= 240);

    // Smooth asymptotic power bar supporting unlimited top speed
    const pct = Math.max(4, Math.min(100, (1.0 - Math.exp(-speedKmh / 145)) * 100));
    this.elFill.style.width = `${pct.toFixed(1)}%`;
    this.elFill.classList.toggle("overspeed", speedKmh > 125 && speedKmh < 240);
    this.elFill.classList.toggle("hyper", speedKmh >= 240);

    this.elLimitBadge.classList.toggle("warning", speedKmh > 122);

    // Extended transmission gears synced with drivetrain audio (or fallback speed bands)
    let gear = gearOverride || "S1";
    if (!gearOverride) {
      if (speedKmh >= 450) gear = "M+";
      else if (speedKmh >= 380) gear = "S8";
      else if (speedKmh >= 320) gear = "S7";
      else if (speedKmh >= 268) gear = "S6";
      else if (speedKmh >= 218) gear = "S5";
      else if (speedKmh >= 168) gear = "S4";
      else if (speedKmh >= 118) gear = "S3";
      else if (speedKmh >= 68) gear = "S2";
    }

    if (this.elGear.textContent !== gear) {
      this.elGear.textContent = gear;
    }
    this.elGear.classList.toggle("high-gear", speedKmh >= 120 && speedKmh < 240);
    this.elGear.classList.toggle("hyper-gear", speedKmh >= 240);

    if (speedKmh < 2.0) {
      this.elDriveMode.textContent = "IDLE";
      this.elDriveMode.className = "hud-drive-mode idle";
    } else if (speedKmh >= 240) {
      this.elDriveMode.textContent = "HYPER";
      this.elDriveMode.className = "hud-drive-mode hyper";
    } else if (speedKmh >= 125) {
      this.elDriveMode.textContent = "SPORT";
      this.elDriveMode.className = "hud-drive-mode sport";
    } else {
      this.elDriveMode.textContent = "DRIVE";
      this.elDriveMode.className = "hud-drive-mode";
    }

    const tripKm = Math.max(0, egoS) / 1000;
    this.elTripDist.textContent = `${tripKm.toFixed(1)} km`;

    const cycleDist = ((egoS % 420) + 420) % 420;
    let distToGantry = 296 - cycleDist;
    if (distToGantry < 0) distToGantry += 420;
    const displayDist = Math.max(20, Math.round(distToGantry / 10) * 10);
    this.elNavDist.textContent = `${displayDist} m`;
    this.elNavRoad.textContent = distToGantry < 160 ? "戈多之外出口" : "滨海高速直行";

    if (this.showAdas && this.elAdasLayer) {
      const mapX = (wx) => 46 + (wx / 3.75) * 18;
      const egoSvgX = Math.max(18, Math.min(74, mapX(egoLatX)));
      this.elAdasEgo.setAttribute("transform", `translate(${egoSvgX.toFixed(1)}, 46)`);

      let rects = "";
      for (const car of trafficCars) {
        if (!car.mesh || !car.mesh.visible) continue;
        const aheadDist = car.s - egoS;
        if (aheadDist < -4 || aheadDist > 125) continue;
        const cx = Math.max(12, Math.min(80, mapX(car.latX)));
        const cy = 44 - (aheadDist / 125) * 38;
        const isCrashed = car.crashed;
        const isClose = aheadDist < 22 && Math.abs(car.latX - egoLatX) < 2.2;
        const fill = isCrashed
          ? "rgba(255, 76, 76, 0.96)"
          : isClose
            ? "rgba(255, 160, 82, 0.92)"
            : "rgba(130, 224, 244, 0.88)";
        const w = 8.5;
        const h = 5.4;
        rects += `<rect x="${(cx - w * 0.5).toFixed(1)}" y="${(cy - h * 0.5).toFixed(1)}" width="${w}" height="${h}" rx="1.6" fill="${fill}" />`;
      }
      this.elAdasLayer.innerHTML = rects;
    }
  }
}

'use strict';
/*
 * geometry.js — visual-angle math, shared by the mapping screen and the report.
 *
 * Model: flat tangent screen. The eye fixates a point F on the screen; the
 * visual angle of any other screen point is the angle subtended at the eye
 * between the gaze axis (through F) and that point. With viewing distance D
 * and on-screen offset s (millimetres) from F:   angle = atan(s / D).
 *
 * This is exact across the central macula and is the classic "tangent screen"
 * (Bjerrum) method. Horizontal angles beyond ~25° are slightly compressed on a
 * curved panel because the 1800R curvature is not modelled — which is why the
 * app offers movable fixation targets to reach the periphery.
 *
 * All stored annotation coordinates are DEGREES relative to the fixation that
 * was active when they were drawn, so a saved map is independent of distance,
 * zoom, and screen, and can be re-plotted in a single retina-centred space.
 */
(function (global) {
  const DEG = 180 / Math.PI;
  const RAD = Math.PI / 180;

  // Retinal anatomy, expressed as eccentricity radius in degrees from fixation.
  const ANATOMY = {
    foveolaRadiusDeg: 0.6, // ~1.2° diameter, peak cone density
    foveaRadiusDeg: 2.5, // ~5° diameter
    maculaRadiusDeg: 9.0, // ~18° diameter
    // Physiological blind spot (optic disc), as a field location (where you
    // are blind), centred temporal to fixation and slightly below the midline.
    blindSpot: { eccDeg: 15.5, belowDeg: 1.5, widthDeg: 5.5, heightDeg: 7.5 },
  };

  // Pixels spanned by 1° at the centre of the field (small-angle, near F).
  function pxPerDegCenter(distMm, mmPerPx) {
    const mmPerDeg = distMm * Math.tan(1 * RAD);
    return mmPerDeg / mmPerPx;
  }

  // Screen pixel → degrees relative to fixation F (screen/viewer orientation:
  // +x = patient's right, +y = down).
  function pxToDeg(px, py, F, distMm, mmPerPx) {
    const dxMm = (px - F.xPx) * mmPerPx;
    const dyMm = (py - F.yPx) * mmPerPx;
    return {
      x: Math.atan2(dxMm, distMm) * DEG,
      y: Math.atan2(dyMm, distMm) * DEG,
    };
  }

  // Degrees relative to fixation F → screen pixel.
  function degToPx(degX, degY, F, distMm, mmPerPx) {
    const dxMm = distMm * Math.tan(degX * RAD);
    const dyMm = distMm * Math.tan(degY * RAD);
    return {
      x: F.xPx + dxMm / mmPerPx,
      y: F.yPx + dyMm / mmPerPx,
    };
  }

  // Blind-spot centre as a field point, in degrees from fixation, for an eye.
  // Temporal = toward the ear: right eye → patient's right (+x); left eye → -x.
  function blindSpotDeg(eye) {
    const sign = eye === 'right' ? 1 : -1;
    return {
      x: sign * ANATOMY.blindSpot.eccDeg,
      y: ANATOMY.blindSpot.belowDeg, // +y = below fixation
    };
  }

  // Half-field that fits on the panel vertically/horizontally at this distance.
  function fieldFitDeg(distMm, mmPerPx, screenWidthPx, screenHeightPx) {
    const halfWmm = (screenWidthPx / 2) * mmPerPx;
    const halfHmm = (screenHeightPx / 2) * mmPerPx;
    return {
      horizDeg: Math.atan2(halfWmm, distMm) * DEG,
      vertDeg: Math.atan2(halfHmm, distMm) * DEG,
    };
  }

  global.EM = { DEG, RAD, ANATOMY, pxPerDegCenter, pxToDeg, degToPx, blindSpotDeg, fieldFitDeg };
})(window);

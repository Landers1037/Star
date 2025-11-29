/**
 * 求解开普勒方程 M = E - e * sin(E)
 * @param {number} M 平近点角 (Mean Anomaly)
 * @param {number} e 离心率 (Eccentricity)
 * @returns {number} 偏近点角 E (Eccentric Anomaly)
 */
export function solveKepler(M, e) {
  let E = M;
  const tolerance = 1e-6;
  let delta = 1;
  let maxIter = 100;

  while (Math.abs(delta) > tolerance && maxIter > 0) {
    delta = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E = E - delta;
    maxIter--;
  }
  return E;
}

/**
 * 根据时间计算行星位置
 * @param {Object} elements 轨道根数
 * @param {Date} time 当前时间
 * @returns {Object} 位置坐标 {x, y, z} 和 距离 r
 */
export function calculatePosition(elements, time) {
  // J2000 历元时间 (2000-01-01 12:00:00 UTC)
  const J2000 = new Date('2000-01-01T12:00:00Z').getTime();
  const d = (time.getTime() - J2000) / 86400000; // 距离 J2000 的天数

  // 计算平近点角 M
  // n = sqrt(mu / a^3) 这里简化处理，直接使用平均运动参数或近似计算
  // M = M0 + n * d
  // 这里的 elements 需要包含 N, i, w, a, e, M (Century variations can be added for precision)
  
  // 简化模型：
  // N = longitude of ascending node (Ω)
  // i = inclination
  // w = argument of perihelion (ω)
  // a = semi-major axis
  // e = eccentricity
  // M = mean anomaly
  
  // 考虑世纪变差 (cy = d / 36525)
  const cy = d / 36525;

  const N = elements.N + (elements.N_dot || 0) * cy;
  const i = elements.i + (elements.i_dot || 0) * cy;
  const w = elements.w + (elements.w_dot || 0) * cy;
  const a = elements.a + (elements.a_dot || 0) * cy;
  const e = elements.e + (elements.e_dot || 0) * cy;
  
  // M_dot is daily motion (n) in our data, so use d (days) instead of cy (centuries)
  // If M_dot was per century, we would use cy.
  const M = elements.M + (elements.M_dot || 0) * d;

  // 转换为弧度
  const deg2rad = Math.PI / 180;
  const E = solveKepler(M * deg2rad, e);

  // 计算轨道平面坐标
  const xv = a * (Math.cos(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);

  // 计算真近点角 v 和 距离 r
  const v = Math.atan2(yv, xv);
  const r = Math.sqrt(xv * xv + yv * yv);

  // 旋转到日心黄道坐标系
  // x = r * (cos(N) * cos(v+w) - sin(N) * sin(v+w) * cos(i))
  // y = r * (sin(N) * cos(v+w) + cos(N) * sin(v+w) * cos(i))
  // z = r * (sin(v+w) * sin(i))
  
  const N_rad = N * deg2rad;
  const w_rad = w * deg2rad;
  const i_rad = i * deg2rad;

  // v is already true anomaly from perihelion, but xv/yv logic implies v is Eccentric anomaly related? 
  // Wait, standard formula:
  // x_orb = r * cos(v)
  // y_orb = r * sin(v)
  // But using E is better:
  // x_orb = a * (cos E - e)
  // y_orb = a * sqrt(1-e^2) * sin E
  // So xv, yv above are correct in orbital plane.

  // Rotate by argument of perihelion w, inclination i, longitude of ascending node N
  // 1. Rotate by w around z-axis (in orbital plane)
  // 2. Rotate by i around x-axis
  // 3. Rotate by N around z-axis
  
  // Combined rotation matrix application:
  // P = r * cos(v) = xv ? No, xv is x in orbital plane aligned with perihelion?
  // Yes, xv is along perihelion. So we just need to rotate xv, yv.
  
  // Coordinates in orbital plane (z=0)
  // Rotate by w (argument of perihelion)
  const x1 = xv * Math.cos(w_rad) - yv * Math.sin(w_rad);
  const y1 = xv * Math.sin(w_rad) + yv * Math.cos(w_rad);
  const z1 = 0;

  // Rotate by i (inclination)
  const x2 = x1;
  const y2 = y1 * Math.cos(i_rad);
  const z2 = y1 * Math.sin(i_rad);

  // Rotate by N (longitude of ascending node)
  const x = x2 * Math.cos(N_rad) - y2 * Math.sin(N_rad);
  const y = x2 * Math.sin(N_rad) + y2 * Math.cos(N_rad);
  const z = z2;

  return { x, y, z, r };
}

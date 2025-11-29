// 轨道根数常量 (J2000 Epoch)
// N: 升交点黄经 (Longitude of ascending node) (deg)
// i: 轨道倾角 (Inclination) (deg)
// w: 近日点幅角 (Argument of perihelion) (deg)
// a: 半长轴 (Semi-major axis) (AU)
// e: 离心率 (Eccentricity)
// M: 平近点角 (Mean anomaly) (deg)
// *_dot: 世纪变差 (per century)

export const OrbitalElements = {
  Mercury: {
    N: 48.33167, N_dot: 3.24587E-5,
    i: 7.00487, i_dot: 5.00E-8,
    w: 29.124, w_dot: 1.01444E-5,
    a: 0.387098, a_dot: 0,
    e: 0.20563, e_dot: 2.5E-8,
    M: 174.7948, M_dot: 4.0923344368 // degrees per day? No, this is usually per day or century. 
    // Usually M = M0 + n * d. 
    // Let's use simplified n (mean motion) in deg/day.
  },
  // To keep it simple and accurate, I will use a standard set for N, i, w, a, e, M and n (daily motion).
};

// Simplified J2000 elements (AU, Degrees)
// M_dot here represents Mean Motion (n) in degrees per day.
export const PlanetsData = {
  Sun: {
    name: "Sun",
    color: "#FFAA00",
    radius: 30.0, // Scaled down in rendering
    texture: "Sun",
    elements: {
      N: 0, i: 0, w: 0, a: 0, e: 0, M: 0, M_dot: 0
    }
  },
  Mercury: {
    name: "Mercury",
    color: "#A5A5A5",
    radius: 0.38, // Relative size (Earth = 1)
    texture: "Mercury",
    elements: {
      N: 48.331, i: 7.005, w: 29.124, a: 0.387, e: 0.2056, M: 174.796, M_dot: 4.092334
    }
  },
  Venus: {
    name: "Venus",
    color: "#E3BB76",
    radius: 0.95,
    texture: "Venus",
    elements: {
      N: 76.680, i: 3.395, w: 54.884, a: 0.723, e: 0.0068, M: 50.416, M_dot: 1.602136
    }
  },
  Earth: {
    name: "Earth",
    color: "#2233FF",
    radius: 1.0,
    texture: "Earth",
    elements: {
      N: 174.873, i: 0.000, w: 288.064, a: 1.000, e: 0.0167, M: 357.529, M_dot: 0.985608
    }
  },
  Mars: {
    name: "Mars",
    color: "#FF3300",
    radius: 0.53,
    texture: "Mars",
    elements: {
      N: 49.558, i: 1.850, w: 286.502, a: 1.524, e: 0.0934, M: 19.412, M_dot: 0.524021
    }
  },
  Jupiter: {
    name: "Jupiter",
    color: "#D9A07E",
    radius: 11.2,
    texture: "Jupiter",
    elements: {
      N: 100.464, i: 1.303, w: 273.867, a: 5.204, e: 0.0489, M: 20.020, M_dot: 0.083085
    }
  },
  Saturn: {
    name: "Saturn",
    color: "#F4D03F",
    radius: 9.45,
    texture: "Saturn",
    hasRing: true,
    elements: {
      N: 113.665, i: 2.485, w: 339.392, a: 9.582, e: 0.0565, M: 317.020, M_dot: 0.033460
    }
  },
  Uranus: {
    name: "Uranus",
    color: "#73C6B6",
    radius: 4.0,
    texture: "Uranus",
    elements: {
      N: 74.006, i: 0.773, w: 96.9988, a: 19.201, e: 0.0463, M: 142.590, M_dot: 0.01173
    }
  },
  Neptune: {
    name: "Neptune",
    color: "#5DADE2",
    radius: 3.88,
    texture: "Neptune",
    elements: {
      N: 131.784, i: 1.768, w: 273.187, a: 30.047, e: 0.0086, M: 260.247, M_dot: 0.00598
    }
  }
};

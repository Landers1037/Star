// 行星贴图资源配置
// 使用 solaris-js 包中的贴图

export const PlanetTextures = {
  // Sun is missing in the package or named differently, checking...
  // Usually solaris-js has sun.jpg, but if not we can use color.
  // Based on LS output: background.jpg, ceres.jpg, corona.jpg, earth.jpg, jupiter.jpg, mars.jpg, mercury.jpg, moon.jpg, neptune.jpg, pluto.jpg, saturn-rings.png, saturn.jpg, uranus.jpg
  
  // Mapping to local public/textures
  Sun: null, // Use emissive color
  Mercury: '/textures/mercury.jpg',
  Venus: null, // Not in list
  Earth: '/textures/earth.jpg',
  Mars: '/textures/mars.jpg',
  Jupiter: '/textures/jupiter.jpg',
  Saturn: '/textures/saturn.jpg',
  Uranus: '/textures/uranus.jpg',
  Neptune: '/textures/neptune.jpg',
};

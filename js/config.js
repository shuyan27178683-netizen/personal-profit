/**
 * BRAIN DANCE PORTFOLIO - Configuration
 * Global settings and scene data
 */

const CONFIG = {
  // Scene Configuration - 6核心场景
  scenes: [
    {
      id: 1,
      date: '2077.08.15',
      title: 'NEURAL INTERFACE',
      subtitle: '神经接口设计系统',
      layer: 'visual',
      works: [
        { title: 'Brain-Computer Interface', category: 'UI/UX Design' },
        { title: 'Neural Network Visualization', category: 'Creative Coding' }
      ]
    },
    {
      id: 2,
      date: '2077.09.22',
      title: 'CYBER OPTICS',
      subtitle: '赛博光学增强',
      layer: 'audio',
      works: [
        { title: 'Augmented Reality HUD', category: 'Product Design' },
        { title: 'Optic Lens Calibration', category: '3D Modeling' }
      ]
    },
    {
      id: 3,
      date: '2077.10.08',
      title: 'SYNTHETIC DREAMS',
      subtitle: '合成梦境装置',
      layer: 'thermal',
      works: [
        { title: 'Dream Recorder App', category: 'Mobile Design' },
        { title: 'REM Sleep Visualizer', category: 'Data Visualization' }
      ]
    },
    {
      id: 4,
      date: '2077.11.14',
      title: 'DATA HEIST',
      subtitle: '数据窃取行动',
      layer: 'visual',
      works: [
        { title: 'Security Breach Dashboard', category: 'Web Application' },
        { title: 'Encryption Visualizer', category: 'Generative Art' }
      ]
    },
    {
      id: 5,
      date: '2077.12.03',
      title: 'STREET SAMURAI',
      subtitle: '街头武士装备',
      layer: 'audio',
      works: [
        { title: 'Combat HUD System', category: 'Game UI' },
        { title: 'Weapon Interface Design', category: 'Industrial Design' }
      ]
    },
    {
      id: 6,
      date: '2078.01.19',
      title: 'NETRUNNER SUITE',
      subtitle: '黑客终极工具',
      layer: 'thermal',
      works: [
        { title: 'Cyberspace Navigator', category: 'VR Experience' },
        { title: 'ICE Breaker Protocol', category: 'Interactive Fiction' }
      ]
    }
  ],

  // Animation Settings
  animation: {
    introDuration: 0.8,
    sceneTransitionDuration: 0.6,
    glitchInterval: 3000,
    scanlineSpeed: 8
  },

  // Audio Settings (for future implementation)
  audio: {
    enabled: false,
    volume: 0.5
  },

  // Interaction Settings
  interaction: {
    dragSensitivity: 1,
    snapThreshold: 0.15,
    hoverDelay: 150
  }
};

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}

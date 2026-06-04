/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, Coupon, Collection } from '../types';

export const CATEGORIES: Category[] = [
  {
    id: '3d-models',
    name: '3D Assets & Models',
    count: 240,
    icon: 'Layers',
    description: 'Ultra high-fidelity GameReady and Cinematic assets with nanite-level detailing.'
  },
  {
    id: 'shaders',
    name: 'Shaders & Materials',
    count: 185,
    icon: 'Sparkles',
    description: 'Dynamic post-processing stacks, custom volumetric, and photorealistic auto-materials.'
  },
  {
    id: 'blueprints',
    name: 'Scripts & Blueprints',
    count: 110,
    icon: 'Cpu',
    description: 'Production-ready game-logic components, modular character controllers, and logic systems.'
  },
  {
    id: 'vfx',
    name: 'VFX & Particles',
    count: 95,
    icon: 'Zap',
    description: 'Stylized & realistic particle emitters, combustion effects, and magic nodes.'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'hyperion-city',
    title: 'Hyperion: Procedural Cyberpunk City Generator',
    tagline: 'Infinite modular neon cityscapes in unreal engine in single clicks',
    description: 'Generate living, breathing cyberpunk metropolises with fully customizable street grids, volumetric neon signage, animated advertisements, and automated rain reflection shaders.',
    longDescription: 'Hyperion redefines cyberpunk worldbuilding. Built from the ground up to leverage Unreal Engine 5 Nanite and Lumen systems, this procedural generator creates complete megacity sectors in real-time. Features fully integrated highway paths, randomized skyscraper stacking, and self-allocating interior lighting rooms that automatically activate or extinguish based on night cycles. Perfect for AAA gaming projects, virtual production, and high-concept cinematic storytellers.',
    price: 149.00,
    rating: 4.9,
    reviewsCount: 38,
    category: 'blueprints',
    tags: ['Cyberpunk', 'Procedural', 'UE5', 'City', 'Modular'],
    features: [
      'One-click road networking and procedural building layout algorithms',
      'Leverages UE5 Nanite geometry and Lumen realtime lighting optimization',
      'Over 250 premium neon signs, modular stores, utility poles, and trash props included',
      'Advanced wet-surface asphalt shader with fully responsive puddle dynamics',
      'Optimized LOD layouts and instanced static meshes for smooth framerates (60fps+ on GTX 3060)'
    ],
    specs: [
      { label: 'Unreal Version', value: '5.1 / 5.2 / 5.3 / 5.4' },
      { label: 'Platform Check', value: 'Windows, PlayStation 5, Xbox Series X' },
      { label: 'File Type', value: '.uproject / .fbx source folder' },
      { label: 'Polygons Count', value: 'Nanite Optimized (12M+ virtual triangles)' },
      { label: 'Textures Resolution', value: '4K PBR Packed Channel Maps' }
    ],
    images: [
      'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800&auto=format&fit=crop', // Cyberpunk neon city represent mockup
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '4.82 GB',
    format: 'Unreal Engine Project Blueprint',
    fileVersion: 'v1.4.2',
    platform: 'Unreal Engine',
    isFeatured: true,
    downloadsCount: 1420,
    releaseDate: '2025-11-20',
    reviewsList: [
      {
         id: 'r1',
         user: 'Zenith_Studio',
         rating: 5,
         text: 'Absolutely legendary blueprint. Saved us several weeks of manual building. The wet asphalt shader alone is worth half the price!',
         date: '2026-02-14',
         verified: true
      },
      {
         id: 'r2',
         user: 'CyberGamer_X',
         rating: 4,
         text: 'Stunning visuals. Requires a high-end machine to run smoothly with Lumen fully maxed out, but the code is incredibly structured and clean.',
         date: '2026-03-01',
         verified: true
      }
    ]
  },
  {
    id: 'pulse-shader-suite',
    title: 'Pulse-X: Volumetric Synthwave Shader Suite',
    tagline: 'Retrofuturistic procedural glows, crt scanlines, and audio-reactive grids',
    description: 'Transform standard flat surfaces into high-end synthwave glowing interfaces, grid maps, and wireframe materials that automatically react to real-time audio inputs.',
    longDescription: 'Pulse-X is the ultimate material library for neon-noir, outrun, and cyberpunk aesthetic lovers. Featuring standard master shaders for Unity 6 and Unreal Engine, this suite allows objects to organically pulse, scan, and dissolve using simple vector mathematics. Designed with robust customization sliders, users can calibrate glow strengths, coordinate warping speeds, and custom audio spectrum thresholds.',
    price: 39.00,
    rating: 4.8,
    reviewsCount: 52,
    category: 'shaders',
    tags: ['Retro', 'Synthwave', 'Audio-Reactive', 'Shader', 'HLSL'],
    features: [
      'Custom HLSL functions compiled for Unity URP/HDRP and Unreal Materials',
      'Frictionless integration with audio files via custom spectrum analyzer scripts',
      'Real-time retro camera post-processing preset with custom chromatic aberration',
      'Zero texture requirements — fully customized procedural grid formulas'
    ],
    specs: [
      { label: 'Compatibility', value: 'Unity 2022+, Unreal Engine 5.0+, Blender 3.6+' },
      { label: 'Shading Language', value: 'HLSL / Unreal Node Graph' },
      { label: 'Render Pipelines', value: 'URP, HDRP, Legacy Standard, Custom' },
      { label: 'Setup Guide', value: 'Step-by-step PDF, YouTube demo video included' }
    ],
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop', // retro pc glow mock
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '342 MB',
    format: 'Unitypackage / Unreal Asset Zip',
    fileVersion: 'v2.1.0',
    platform: 'All Platforms',
    isFeatured: true,
    downloadsCount: 3890,
    releaseDate: '2026-01-10',
    reviewsList: [
      {
         id: 'r3',
         user: 'NeonDriver_99',
         rating: 5,
         text: 'The best synthwave shader in the game! The glow pulses perfectly to my game soundtracks. Super easy interface.',
         date: '2026-05-18',
         verified: true
      }
    ]
  },
  {
    id: 'nebula-skybox',
    title: 'Nebula-9: Cinematic Sci-Fi Space Skybox System',
    tagline: 'Procedural custom nebulae, rotating supermassive stars, and dynamic solar flares',
    description: 'Immerse your users in unmatched cosmic depth with an infinite-range, volumetric procedural skybox containing customizable gas textures, dynamic stellar collisions, and real-time shadows.',
    longDescription: 'Nebula-9 is more than a sky sphere. It is a fully interactive cosmic dome script. Featuring multi-layered particle nebulae, orbital rotational parameters, cosmic storm flashes, and automatic solar-glow directional lighting. Perfect for space simulators, ambient sci-fi shooters, or stylized flight simulators.',
    price: 59.00,
    rating: 4.7,
    reviewsCount: 19,
    category: 'shaders',
    tags: ['Space', 'Skybox', 'Volumetric', 'Sci-Fi', 'Cosmic'],
    features: [
      'Dynamic star catalog with customizable constellation mapping lines',
      'Realistic volumetric particle dust simulation driven by lightweight shaders',
      'Rotational sky speeds synchronized directly with day/night game timing systems',
      'High-contrast HDR star maps calibrated up to 16K resolution exports'
    ],
    specs: [
      { label: 'Engine Support', value: 'All Engines (custom cubemaps / script hooks)' },
      { label: 'Max Export', value: '16K Ultra-HDR Exr maps' },
      { label: 'Layers', value: '8 dynamic atmospheric star/nebula structures' },
      { label: 'Memory Allocation', value: 'Extremely lightweight (< 150MB VRAM)' }
    ],
    images: [
      'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop', // Galaxy nebula
      'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '1.25 GB',
    format: 'HDR / EXR + Custom Shader Presets',
    fileVersion: 'v3.0.1',
    platform: 'All Platforms',
    isFeatured: false,
    downloadsCount: 890,
    releaseDate: '2025-08-14',
    reviewsList: [
      {
         id: 'r4',
         user: 'Orion_Indies',
         rating: 5,
         text: 'Absolute masterpiece. Setting up space maps in Unity was a nightmare index. Highly highly recommended.',
         date: '2026-03-22',
         verified: true
      }
    ]
  },
  {
    id: 'aegis-prime-mech',
    title: 'Aegis Prime: Modular Mech Combat Suit',
    tagline: 'High-end cybernetic battle exoskeleton with customizable modular attachments',
    description: 'A fully rigged, high-poly combat mech model with over 45 interchangeable weapons, jet thrusters, armor plating options, and custom battle-worn decal systems.',
    longDescription: 'Aegis Prime is a premium combat chassis ready for cinematic deployment or character selection screens. Rigged to the standard UE5 mannequin skeleton and Unity humanoid rig, it integrates with modern character templates in seconds. Includes hand-painted custom decal grids, carbon fiber overlay textures, laser weaponry static meshes, and 6 custom cyberpunk colorways.',
    price: 89.00,
    rating: 5.0,
    reviewsCount: 14,
    category: '3d-models',
    tags: ['3D Asset', 'Rigged', 'Mech', 'Sci-Fi', 'Robot', 'Blender'],
    features: [
      'Expertly rigged and weight-painted to Unreal Mannequin / Humanoid Standard',
      'Over 45 modular structural attachments: Railguns, Jetpacks, Shields, Gatlings',
      'Dynamic rust, mud, and bullet hole decay overlay slider system',
      'Include Blender (.blend) file with fully configured armature and IK handles'
    ],
    specs: [
      { label: 'Polygon Count', value: '55,000 to 120,000 based on modules active' },
      { label: 'Rig Standard', value: 'UE5 Manny & Joint-Oriented Unity Humanoid' },
      { label: 'Formats Available', value: '.FBX, .OBJ, .Blend, .Max' },
      { label: 'Animations Included', value: '14 Core Movement Anims (Walk, Run, Boost, Laser-Fire)' }
    ],
    images: [
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop', // futuristic mech
      'https://images.unsplash.com/photo-1549692520-acc6669e2f0c?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '780 MB',
    format: 'FBX Rigged Mesh + PBR Textures',
    fileVersion: 'v1.1.2',
    platform: 'Blender',
    isFeatured: true,
    downloadsCount: 512,
    releaseDate: '2026-02-28',
    reviewsList: [
      {
         id: 'r5',
         user: 'MechaManiac',
         rating: 5,
         text: 'Flawless topology, pristine weighting, and the modular parts fit together like lego. Will be buying other suits from this creator!',
         date: '2026-05-02',
         verified: true
      }
    ]
  },
  {
    id: 'chronos-weather',
    title: 'Chronos: Dynamic Weather & Celestial Cycles',
    tagline: 'Photorealistic weather transition logic with full physical sky dynamics',
    description: 'An advanced ambient simulation system that models correct light barometric pressures, volumetric thick fog layers, rain streaks, snow drifting, and thunderbolts.',
    longDescription: 'Chronos transforms flat scene setups into cinematic, living environments. Built using pure computational math and procedural skybox logic, it smoothly transitions from radiant sunny skies into intense tropical storms or blizzard conditions. All cloud density, wind vectors, and puddling scales are fully customizable through easy-to-use parameter sliders.',
    price: 75.00,
    rating: 4.6,
    reviewsCount: 22,
    category: 'blueprints',
    tags: ['Weather', 'Skybox', 'Dynamic', 'Simulation', 'Rain'],
    features: [
      'Adaptive sky light scattering synchronized with hour angles',
      'Realistic rain splash, wind distortion, and mist foliage interactions',
      'Advanced thunder striking algorithm with realistic sound delays and flash ranges',
      'Calibrated thermal performance index to keep GPU allocation minor'
    ],
    specs: [
      { label: 'Unreal Support', value: '5.0 / 5.1 / 5.2 / 5.3 / 5.4' },
      { label: 'Weather Types', value: 'Sunny, Clear, Foggy, Rain, Snow, Thunderstorm, Blizzard' },
      { label: 'Global Presets', value: 'Desert Heat, Nordic Frost, Tropical Monsoon, Deep Space' },
      { label: 'VRAM Usage', value: 'Dynamic cache (averages 90MB)' }
    ],
    images: [
      'https://images.unsplash.com/photo-1438382458652-59f9ef20a39c?q=80&w=800&auto=format&fit=crop', // foggy forest weather
      'https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '1.14 GB',
    format: 'Unreal Blueprint Subsystem',
    fileVersion: 'v2.5.0',
    platform: 'Unreal Engine',
    isFeatured: false,
    downloadsCount: 1620,
    releaseDate: '2025-06-18',
    reviewsList: [
      {
         id: 'r6',
         user: 'GlowGames',
         rating: 4,
         text: 'Highly customizable. Transition curves are extremely smooth. The weather logic helps with creating atmospheric tension automatically.',
         date: '2025-12-05',
         verified: true
      }
    ]
  },
  {
    id: 'quantum-ray-vfx',
    title: 'Quantum-Ray: AAA Particle VFX Stack',
    tagline: 'High-energy plasma blasts, solar flare particles, and spatial warping rings',
    description: 'A stellar visual library featuring cinematic magical explosions, particle cascades, high-voltage beam networks, and micro-dust fields.',
    longDescription: 'Quantum-Ray provides game developers with instant, AAA quality orbital bursts. Optimized for Niagara (Unreal Engine 5) and Shuriken (Unity 6), these materials use absolute vector mathematics instead of heavy sprites, reducing load weights and enabling spectacular dynamic collisions in real-time.',
    price: 45.00,
    rating: 4.9,
    reviewsCount: 29,
    category: 'vfx',
    tags: ['Niagara', 'VFX', 'Particles', 'Explosion', 'Unity'],
    features: [
      'Includes 35 complete, production-ready particle system templates',
      'Engineered with GPU-driven particles supporting up to 100,000 stars on-screen',
      'Fully-parameterized colors corresponding with impact speed vectors',
      'Integrated with mesh emitter maps to easily spark particles from character armatures'
    ],
    specs: [
      { label: 'Pipeline Format', value: 'Niagara Systems / Unity Shuriken VFX Graph' },
      { label: 'Performance Max', value: 'GPU-Instanced particles with custom shaders' },
      { label: 'Scale Factor', value: 'Fully vector scalable (perfect from tiny spark to meganova)' },
      { label: 'Asset Class', value: 'Niagara Logic, custom textures' }
    ],
    images: [
      'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=800&auto=format&fit=crop', // neon colored ray lights
      'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '620 MB',
    format: 'UnityPackage & UE5 uasset',
    fileVersion: 'v1.8.1',
    platform: 'Unity',
    isFeatured: false,
    downloadsCount: 1105,
    releaseDate: '2026-03-14',
    reviewsList: [
      {
         id: 'r7',
         user: 'CyberWarlock',
         rating: 5,
         text: 'Mindblowing optimization. Spawning 20 dynamic high-energy beams in the same frame without dropping a single frame on our VR tests.',
         date: '2026-05-20',
         verified: true
      }
    ]
  },
  {
    id: 'retro-vapor-pack',
    title: 'VaporAURA: Retro 90s Post-Processing Stack',
    tagline: 'Lush VHS color anomalies, scanlines, analog artifacts, and radial blurs',
    description: 'Replicate the gorgeous nostalgia of 90s gaming consoles and CRT monitors with this modular, light post-processing screen controller.',
    longDescription: 'VaporAURA delivers the warm, glitchy retro vibe effortlessly. Rather than simple screen overlays, this stack uses custom vertex offsetting and screen-space distortion grids to mimic cathode ray tube curvature, chromatic tape alignment drift, color bleeding, and tape-tracking flickers. Excellent for horror games, arcade simulation layouts, and vaporwave dreamscapes.',
    price: 32.00,
    rating: 4.8,
    reviewsCount: 45,
    category: 'shaders',
    tags: ['Retro', 'VHS', 'Analogue', 'Glitch', 'Post-Processing'],
    features: [
      'Fully adjustable physical CRT screen curvature grid overlay module',
      'Analog VHS tracking glints, cassette tape ripples, and static glitches',
      'Includes a retro sound filter plugin replicating 8-bit output sounds',
      'Seamless UI toggles to adjust noise multipliers in playmode'
    ],
    specs: [
      { label: 'Platform Logic', value: 'Universal Post Processing (Built-in Script)' },
      { label: 'Engine Support', value: 'Unity HDRP/URP, Unreal Post-Process Material, Blender Composit' },
      { label: 'Asset Class', value: 'Full Post Process Stack & Custom HLSL scripts' },
      { label: 'VRAM Draw', value: 'Negligible (Less than 5MB)' }
    ],
    images: [
      'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=800&auto=format&fit=crop', // retro arcade layout
      'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '120 MB',
    format: 'Unity package / Unreal Shader config',
    fileVersion: 'v1.2.0',
    platform: 'Unity',
    isFeatured: false,
    downloadsCount: 2240,
    releaseDate: '2025-09-02',
    reviewsList: [
      {
         id: 'r8',
         user: 'TapeDungeon',
         rating: 5,
         text: 'Used this for our PS1-style retro indie catalog. The screen curvature coordinates are extremely authentic!',
         date: '2025-11-29',
         verified: true
      }
    ]
  },
  {
    id: 'hologram-blueprint',
    title: 'OmniScribe: Hologram Blueprint & Material Suite',
    tagline: 'Real-time interactive matrix scan grids, cybernetic medical nodes, and target screens',
    description: 'Spawn complex sci-fi futuristic interfaces, digital blueprint cards, and sci-fi data widgets with custom physical flickering and dynamic interactive hover feedback.',
    longDescription: 'OmniScribe builds breathtaking holographic models in seconds. Apply the materal directly to any static or skeletal mesh to convert its surface into an elegant neon grid with scanlines, coordinates metadata, glitchy structural breakdowns, and physical float ranges. Fully responsive to trigger events, allowing holograms to boot, collapse, or sound off dynamically.',
    price: 49.00,
    rating: 5.0,
    reviewsCount: 18,
    category: 'blueprints',
    tags: ['Hologram', 'Sci-Fi', 'UI', 'HUD', 'Materials'],
    features: [
      'Procedural node shader lines requiring no UV coordinates setup',
      'Interactive widgets supporting mouse hover, clicks, and physical coordinate tracks',
      'Custom glitch and warning event nodes to prompt dynamic visual notifications',
      'Pristine optimization - handles 50 concurrent holograms without impact'
    ],
    specs: [
      { label: 'Engine Support', value: 'Unreal Engine 5.1+ / Unity HDRP 2022+' },
      { label: 'Base Meshes', value: 'Includes 12 pre-built sci-fi UI meshes (Globe, Heart, Tech Star)' },
      { label: 'Glow Type', value: 'Lumen responsive emissive glow' },
      { label: 'Code Base', value: '100% vector-computational material graph' }
    ],
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop', // hologram/pc chips represent
      'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=800&auto=format&fit=crop'
    ],
    fileSize: '410 MB',
    format: 'UE5 Asset folder & Blueprints zip',
    fileVersion: 'v2.2.0',
    platform: 'Unreal Engine',
    isFeatured: true,
    downloadsCount: 955,
    releaseDate: '2026-04-01',
    reviewsList: [
      {
         id: 'r9',
         user: 'GalaxyAtlas',
         rating: 5,
         text: 'Simply phenomenal. Dragged the material onto our spaceship cockpit console and it instantly looked like an advanced AAA space sim. Stunning.',
         date: '2026-04-10',
         verified: true
      }
    ]
  }
];

export const INSTANT_COUPONS: Coupon[] = [
  { code: 'AETHER20', discountPercent: 20, description: '20% off all modern futuristic assets' },
  { code: 'VOIDCYBER', discountPercent: 30, description: '30% exclusive promo for cyberpunk city generators' },
  { code: 'NEONGAMES', discountPercent: 15, description: '15% off shaders & volumetric files' }
];

export const COLLECTIONS: Collection[] = [
  {
    id: 'cyberpunk-neon',
    title: 'Cyberpunk Awakening',
    description: 'Pre-config high-end wet shaders, procedural metropolis engines, and neon assets to start building realistic cyberpunk worlds.',
    image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=800&auto=format&fit=crop',
    productIds: ['hyperion-city', 'pulse-shader-suite', 'hologram-blueprint'],
    tag: 'Cyberpunk'
  },
  {
    id: 'scifi-cosmos',
    title: 'Galactic Voyager Suite',
    description: 'Immersive infinite skyboxes, high-fidelity standard rigid mechs, holographic cockpit blueprints, and orbital beam stars.',
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=800&auto=format&fit=crop',
    productIds: ['nebula-skybox', 'aegis-prime-mech', 'quantum-ray-vfx'],
    tag: 'Deep Space'
  },
  {
    id: 'retro-arcade',
    title: 'Arcade Classic nostalgia',
    description: 'Procedural chromatic Tape glitches, active scanline post-processes, synthesis wave glow shaders, and CRT displays.',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop',
    productIds: ['pulse-shader-suite', 'retro-vapor-pack'],
    tag: 'Retrowave'
  }
];

// Based on the AI Toolkit by NinA AI Agency, https://www.nina-ai.nl/en/toolkit/cinematic/meekijk-robot

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

export default function RobotCanvas({
  className = '',
  voiceState = 'idle',
  getOutputVolume = null,
}) {
  const containerRef = useRef(null);
  const voiceStateRef = useRef(voiceState);
  const getOutputVolumeRef = useRef(getOutputVolume);

  useEffect(() => {
    voiceStateRef.current = voiceState;
  }, [voiceState]);

  useEffect(() => {
    getOutputVolumeRef.current = getOutputVolume;
  }, [getOutputVolume]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = mq.matches;
    const handleMotionChange = () => {
      reducedMotion = mq.matches;
    };
    mq.addEventListener('change', handleMotionChange);

    // Scene setup
    const scene = new THREE.Scene();

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 460;
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    // Cinematic lighting: soft ambient, warm key light, violet rim light + subtle cyan fill
    const ambientLight = new THREE.AmbientLight(0xc4b5fd, 0.7);
    scene.add(ambientLight);

    const warmKeyLight = new THREE.DirectionalLight(0xfff1e0, 2.2);
    warmKeyLight.position.set(3.5, 4.2, 4.5);
    scene.add(warmKeyLight);

    const violetRimLight = new THREE.DirectionalLight(0xa855f7, 2.6);
    violetRimLight.position.set(-4.0, 2.5, -3.0);
    scene.add(violetRimLight);

    const cyanFillLight = new THREE.PointLight(0x22d3ee, 2.0, 14);
    cyanFillLight.position.set(2.5, -1.2, 2.8);
    scene.add(cyanFillLight);

    // Shared materials (MeshStandardMaterial with low roughness for a soft sheen)
    const armorMat = new THREE.MeshStandardMaterial({
      color: 0xeae8ff,
      roughness: 0.22,
      metalness: 0.18,
    });

    const darkJointMat = new THREE.MeshStandardMaterial({
      color: 0x16142c,
      roughness: 0.35,
      metalness: 0.55,
    });

    const visorGlassMat = new THREE.MeshStandardMaterial({
      color: 0x060614,
      roughness: 0.08,
      metalness: 0.35,
    });

    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.8,
      roughness: 0.2,
      metalness: 0.1,
    });

    const violetGlowMat = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0xa855f7,
      emissiveIntensity: 1.7,
      roughness: 0.2,
      metalness: 0.1,
    });

    const eyeWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x818cf8,
      emissiveIntensity: 0.55,
      roughness: 0.15,
      metalness: 0.05,
    });

    const pupilMat = new THREE.MeshStandardMaterial({
      color: 0x050510,
      roughness: 0.1,
      metalness: 0.3,
    });

    // Root robot group
    const robotGroup = new THREE.Group();
    robotGroup.position.set(0, -0.25, 0);
    scene.add(robotGroup);

    // --- TORSO GROUP ---
    const torsoGroup = new THREE.Group();
    robotGroup.add(torsoGroup);

    // Rounded torso
    const torsoGeo = new THREE.CapsuleGeometry(0.68, 0.52, 16, 32);
    const torsoMesh = new THREE.Mesh(torsoGeo, armorMat);
    torsoMesh.position.set(0, -0.62, 0);
    torsoMesh.scale.set(1.06, 0.95, 0.85);
    torsoGroup.add(torsoMesh);

    // Dark waist / lower core
    const waistGeo = new THREE.CylinderGeometry(0.45, 0.34, 0.42, 24);
    const waistMesh = new THREE.Mesh(waistGeo, darkJointMat);
    waistMesh.position.set(0, -1.16, 0);
    torsoGroup.add(waistMesh);

    // Chest dark emblem plate
    const chestPlateShape = createRoundedRectShape(0.48, 0.38, 0.1);
    const chestPlateGeo = new THREE.ExtrudeGeometry(chestPlateShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.02,
      bevelThickness: 0.02,
    });
    const chestPlate = new THREE.Mesh(chestPlateGeo, darkJointMat);
    chestPlate.position.set(0, -0.52, 0.53);
    torsoGroup.add(chestPlate);

    // Glowing atom core on chest
    const atomCoreGeo = new THREE.SphereGeometry(0.06, 16, 16);
    const atomCore = new THREE.Mesh(atomCoreGeo, cyanGlowMat);
    atomCore.position.set(0, -0.52, 0.62);
    torsoGroup.add(atomCore);

    const ringGeo = new THREE.TorusGeometry(0.14, 0.014, 12, 32);
    const ring1 = new THREE.Mesh(ringGeo, violetGlowMat);
    ring1.position.set(0, -0.52, 0.62);
    ring1.rotation.set(0.55, 0.3, 0.4);
    torsoGroup.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, cyanGlowMat);
    ring2.position.set(0, -0.52, 0.62);
    ring2.rotation.set(-0.55, -0.3, -0.4);
    torsoGroup.add(ring2);

    // Shoulders & subtle arms
    const shoulderGeo = new THREE.SphereGeometry(0.24, 20, 20);
    const armGeo = new THREE.CapsuleGeometry(0.16, 0.42, 12, 20);

    [-1, 1].forEach((side) => {
      const shoulder = new THREE.Mesh(shoulderGeo, darkJointMat);
      shoulder.position.set(side * 0.8, -0.35, 0);
      torsoGroup.add(shoulder);

      const arm = new THREE.Mesh(armGeo, armorMat);
      arm.position.set(side * 0.94, -0.72, 0.06);
      arm.rotation.z = side * 0.18;
      arm.rotation.x = -0.18;
      torsoGroup.add(arm);
    });

    // --- NECK ---
    const neckGeo = new THREE.CylinderGeometry(0.2, 0.25, 0.34, 24);
    const neckMesh = new THREE.Mesh(neckGeo, darkJointMat);
    neckMesh.position.set(0, 0.08, 0);
    torsoGroup.add(neckMesh);

    // --- HEAD GROUP ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.68, 0);
    robotGroup.add(headGroup);

    // Rounded-square head shell
    const headShape = createRoundedRectShape(1.56, 1.24, 0.42);
    const headGeo = new THREE.ExtrudeGeometry(headShape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 1,
      bevelSize: 0.22,
      bevelThickness: 0.24,
    });
    headGeo.center();
    const headMesh = new THREE.Mesh(headGeo, armorMat);
    headGroup.add(headMesh);

    // Dark glass face screen
    const visorShape = createRoundedRectShape(1.34, 0.94, 0.28);
    const visorGeo = new THREE.ExtrudeGeometry(visorShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.03,
      bevelThickness: 0.03,
    });
    visorGeo.center();
    const visorMesh = new THREE.Mesh(visorGeo, visorGlassMat);
    visorMesh.position.set(0, -0.02, 0.56);
    headGroup.add(visorMesh);

    // Ear cups with glowing cyan rings
    const earCupGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.18, 28);
    const earRingGeo = new THREE.TorusGeometry(0.22, 0.032, 12, 32);

    [-1, 1].forEach((side) => {
      const earCup = new THREE.Mesh(earCupGeo, darkJointMat);
      earCup.rotation.z = Math.PI / 2;
      earCup.position.set(side * 1.02, 0, -0.02);
      headGroup.add(earCup);

      const earRing = new THREE.Mesh(earRingGeo, cyanGlowMat);
      earRing.rotation.y = side * (Math.PI / 2);
      earRing.position.set(side * 1.12, 0, -0.02);
      headGroup.add(earRing);
    });

    // Antenna with glowing orb
    const antennaStemGeo = new THREE.CylinderGeometry(0.03, 0.045, 0.42, 14);
    const antennaStem = new THREE.Mesh(antennaStemGeo, darkJointMat);
    antennaStem.position.set(-0.36, 0.96, -0.05);
    antennaStem.rotation.z = 0.22;
    headGroup.add(antennaStem);

    const antennaTipGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const antennaTip = new THREE.Mesh(antennaTipGeo, violetGlowMat);
    antennaTip.position.set(-0.42, 1.18, -0.05);
    headGroup.add(antennaTip);

    // Glowing eyes
    const eyesGroup = new THREE.Group();
    eyesGroup.position.set(0, -0.02, 0.62);
    headGroup.add(eyesGroup);

    const eyeGeo = new THREE.SphereGeometry(0.22, 24, 24);
    const pupilGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const catchlightGeo = new THREE.SphereGeometry(0.035, 12, 12);

    const createEye = (xOffset) => {
      const eyeWrapper = new THREE.Group();
      eyeWrapper.position.set(xOffset, 0, 0);

      const sclera = new THREE.Mesh(eyeGeo, eyeWhiteMat);
      sclera.scale.set(0.95, 1.05, 0.45);
      eyeWrapper.add(sclera);

      const pupil = new THREE.Mesh(pupilGeo, pupilMat);
      pupil.position.set(0, 0, 0.08);
      pupil.scale.set(1, 1, 0.55);
      eyeWrapper.add(pupil);

      const catchlight = new THREE.Mesh(catchlightGeo, eyeWhiteMat);
      catchlight.position.set(0.045, 0.05, 0.125);
      eyeWrapper.add(catchlight);

      eyesGroup.add(eyeWrapper);
      return { eyeWrapper, pupil };
    };

    const leftEye = createEye(-0.33);
    const rightEye = createEye(0.33);

    // Interaction & animation state
    const maxYaw = THREE.MathUtils.degToRad(35);
    const maxPitch = THREE.MathUtils.degToRad(20);

    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let lastInteractionTime = performance.now();
    let isIdle = false;

    // Blink state
    let nextBlinkTime = performance.now() + 3000 + Math.random() * 3000;
    let blinkProgress = -1; // -1 = not blinking

    const updateTargetFromClientXY = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = THREE.MathUtils.clamp((clientX - centerX) / (window.innerWidth * 0.5), -1, 1);
      const normY = THREE.MathUtils.clamp((clientY - centerY) / (window.innerHeight * 0.5), -1, 1);

      targetYaw = normX * maxYaw;
      targetPitch = normY * maxPitch;
      lastInteractionTime = performance.now();
      isIdle = false;
    };

    const handlePointerMove = (e) => {
      if (reducedMotion) return;
      updateTargetFromClientXY(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (reducedMotion || !e.touches || !e.touches[0]) return;
      updateTargetFromClientXY(e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleKeyDown = (e) => {
      if (reducedMotion) return;
      const step = 0.14;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        targetYaw = THREE.MathUtils.clamp(targetYaw - step, -maxYaw, maxYaw);
        lastInteractionTime = performance.now();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        targetYaw = THREE.MathUtils.clamp(targetYaw + step, -maxYaw, maxYaw);
        lastInteractionTime = performance.now();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        targetPitch = THREE.MathUtils.clamp(targetPitch - step, -maxPitch, maxPitch);
        lastInteractionTime = performance.now();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        targetPitch = THREE.MathUtils.clamp(targetPitch + step, -maxPitch, maxPitch);
        lastInteractionTime = performance.now();
      } else if (e.key === ' ') {
        e.preventDefault();
        blinkProgress = 0;
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('keydown', handleKeyDown);

    // ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 1);
        const h = Math.max(entry.contentRect.height, 1);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      }
    });
    resizeObserver.observe(container);

    // IntersectionObserver (only render while visible)
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    let prevTime = performance.now();

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) {
        prevTime = now;
        return;
      }

      const dt = Math.min((now - prevTime) / 1000, 0.1);
      prevTime = now;

      if (reducedMotion) {
        headGroup.rotation.set(0, 0, 0);
        torsoGroup.rotation.set(0, 0, 0);
        eyesGroup.position.set(0, -0.02, 0.62);
        leftEye.eyeWrapper.scale.y = 1;
        rightEye.eyeWrapper.scale.y = 1;
        renderer.render(scene, camera);
        return;
      }

      // Idle calm look-around after 2.5 seconds of inactivity
      if (now - lastInteractionTime > 2500) {
        isIdle = true;
      }
      if (isIdle) {
        const t = now * 0.001;
        targetYaw = Math.sin(t * 0.65) * 0.28 + Math.sin(t * 0.25) * 0.1;
        targetPitch = Math.cos(t * 0.5) * 0.12;
      }

      // Smooth lerp (~0.08 per frame)
      const lerpAmt = 0.08;
      currentYaw += (targetYaw - currentYaw) * lerpAmt;
      currentPitch += (targetPitch - currentPitch) * lerpAmt;

      // Head turns toward cursor (plus subtle voice-state expression)
      const activeVoiceState = voiceStateRef.current;
      let voiceYawOffset = 0;
      let voicePitchOffset = 0;
      let atomSpinSpeed = 0.8;

      if (activeVoiceState === 'connecting' || activeVoiceState === 'thinking') {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.008);
        cyanGlowMat.emissiveIntensity = 1.4 + pulse * 1.4;
        violetGlowMat.emissiveIntensity = 1.4 + (1 - pulse) * 1.4;
        eyeWhiteMat.emissiveIntensity = 0.65 + pulse * 0.35;
        voicePitchOffset = Math.sin(now * 0.004) * 0.04;
        atomSpinSpeed = 2.2;
      } else if (activeVoiceState === 'listening') {
        const pulse = 0.5 + 0.5 * Math.sin(now * 0.005);
        cyanGlowMat.emissiveIntensity = 2.2 + pulse * 0.9;
        violetGlowMat.emissiveIntensity = 1.9 + pulse * 0.7;
        eyeWhiteMat.emissiveIntensity = 0.85;
        voiceYawOffset = -0.05;
        voicePitchOffset = -0.04;
        atomSpinSpeed = 1.5;
      } else if (activeVoiceState === 'speaking') {
        const rawVol = getOutputVolumeRef.current ? getOutputVolumeRef.current() : 0.35;
        const vol = THREE.MathUtils.clamp(rawVol, 0.08, 1);
        const wave = 0.5 + 0.5 * Math.sin(now * 0.022);
        const reactive = vol * 0.75 + wave * 0.25;
        cyanGlowMat.emissiveIntensity = 1.9 + reactive * 2.4;
        violetGlowMat.emissiveIntensity = 1.8 + reactive * 2.2;
        eyeWhiteMat.emissiveIntensity = 0.7 + reactive * 0.7;
        voicePitchOffset = Math.sin(now * 0.018) * 0.045 * (0.4 + vol);
        atomSpinSpeed = 2.8 + vol * 2.5;
      } else {
        cyanGlowMat.emissiveIntensity = 1.8;
        violetGlowMat.emissiveIntensity = 1.7;
        eyeWhiteMat.emissiveIntensity = 0.55;
      }

      headGroup.rotation.y = currentYaw + voiceYawOffset;
      headGroup.rotation.x = currentPitch + voicePitchOffset;

      // Torso turns a quarter as much
      torsoGroup.rotation.y = currentYaw * 0.25;
      torsoGroup.rotation.x = currentPitch * 0.25;

      // Subtle floating hover + chest atom spin
      const floatY = Math.sin(now * 0.0018) * 0.06;
      robotGroup.position.y = -0.25 + floatY;
      ring1.rotation.z += dt * atomSpinSpeed;
      ring2.rotation.z -= dt * atomSpinSpeed;

      // Eyes shift slightly in direction of gaze
      const eyeShiftX = (currentYaw / maxYaw) * 0.06;
      const eyeShiftY = -(currentPitch / maxPitch) * 0.04;
      eyesGroup.position.x = eyeShiftX;
      eyesGroup.position.y = -0.02 + eyeShiftY;
      leftEye.pupil.position.x = eyeShiftX * 0.45;
      leftEye.pupil.position.y = eyeShiftY * 0.45;
      rightEye.pupil.position.x = eyeShiftX * 0.45;
      rightEye.pupil.position.y = eyeShiftY * 0.45;

      // Blink every 3 to 6 seconds (scale y to 0.1 and back)
      if (blinkProgress < 0 && now >= nextBlinkTime) {
        blinkProgress = 0;
      }
      if (blinkProgress >= 0) {
        blinkProgress += dt * 7.5;
        const scaleY =
          blinkProgress <= 0.5
            ? THREE.MathUtils.lerp(1, 0.1, blinkProgress * 2)
            : THREE.MathUtils.lerp(0.1, 1, (blinkProgress - 0.5) * 2);

        leftEye.eyeWrapper.scale.y = scaleY;
        rightEye.eyeWrapper.scale.y = scaleY;

        if (blinkProgress >= 1) {
          blinkProgress = -1;
          leftEye.eyeWrapper.scale.y = 1;
          rightEye.eyeWrapper.scale.y = 1;
          nextBlinkTime = now + 3000 + Math.random() * 3000;
        }
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('keydown', handleKeyDown);
      mq.removeEventListener('change', handleMotionChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      role="img"
      aria-label="Interactive 3D AI Robot that follows your cursor. Use arrow keys to look around or Space to blink."
      className={`relative h-full w-full cursor-grab focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded-3xl ${className}`}
    />
  );
}

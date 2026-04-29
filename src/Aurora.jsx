import React, { useRef, useEffect } from "react";
import * as THREE from "three";

export default function Aurora() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.PlaneGeometry(2, 2);
    const uniforms = {
      uTime: { value: 0.0 },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv; 
          // Nyt p.y = 0 on ALHAALLA ja 1 on YLHÄÄLLÄ (standardi)

          float aurora = 0.0;
          float timeSpeed = uTime * 0.4;
          
          // Aaltoilu
          float base_wave = sin(p.x * 2.5 + timeSpeed) * 0.15;
          float mid_wave = sin(p.x * 6.0 - timeSpeed * 1.3) * 0.08;
          float fine_wave = sin(p.x * 15.0 + timeSpeed * 2.1) * 0.03;
          float combined_wave = base_wave + mid_wave + fine_wave;

          // --- SIJAINTI ---
          // 0.5 on keskellä, 0.8 on korkealla.
          float target_y = 0.75 + combined_wave; 

          float thickness = 0.005;
          float glow_width = 0.15;
          
          float dist = abs(p.y - target_y);
          float glow = smoothstep(thickness, thickness + glow_width, dist);
          
          aurora = 1.0 - glow;
          
          // Reunojen pehmennys ja kirkkaus
          aurora *= pow(1.0 - clamp(dist * 4.0, 0.0, 1.0), 2.0);
          aurora *= smoothstep(0.0, 0.2, p.x) * smoothstep(1.0, 0.8, p.x);

          vec3 color = vec3(0.1, 0.9, 0.5); // Vihreä
          color = mix(color, vec3(0.0, 0.5, 1.0), p.y - 0.3); // Sinertävä yläreuna
          
          gl_FragColor = vec4(color * aurora * 1.8, aurora * 0.8);
        }
      `
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    let animationFrameId;
    const animate = (time) => {
      uniforms.uTime.value = time * 0.001;
      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };
    animate(0);

    const handleResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // MUUTETTU: width: 100% (ei 600%)
  return (
    <div 
      ref={mountRef} 
      className="aurora-canvas" 
      style={{ 
        position: 'absolute', 
        top: -150, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        pointerEvents: 'none', 
        zIndex: 0 
      }} 
    />
  );
}
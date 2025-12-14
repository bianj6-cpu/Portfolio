
import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

interface NeuralHelixGalleryProps {
  urls: string[];
}

const NeuralHelixGallery: React.FC<NeuralHelixGalleryProps> = ({ urls }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  
  // State for loading
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const totalImages = urls.length;

  useEffect(() => {
    if (!mountRef.current) return;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    // Depth fog for "staggered" depth perception
    scene.fog = new THREE.Fog(0xffffff, 800, 3000);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 5000);
    // Initial Camera Position
    const INITIAL_CAMERA_Z = 600;
    camera.position.set(0, 0, INITIAL_CAMERA_Z);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Clear
    while (mountRef.current.firstChild) {
      mountRef.current.removeChild(mountRef.current.firstChild);
    }
    mountRef.current.appendChild(renderer.domElement);

    // --- GEOMETRY ---
    const group = new THREE.Group();
    scene.add(group);

    const textureLoader = new THREE.TextureLoader();
    const meshes: THREE.Mesh[] = [];
    
    // Stagger Configuration
    const Z_SPACING = 500; // Distance between images in depth
    const SCATTER_X = 250; // Max horizontal scatter
    const SCATTER_Y = 150; // Max vertical scatter
    
    // Base Height for images
    const BASE_HEIGHT = 280;

    let loaded = 0;
    const itemData: { mesh: THREE.Mesh, width: number, height: number, z: number }[] = [];

    const onTextureLoad = (texture: THREE.Texture, index: number) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.generateMipmaps = false;

      const imgW = texture.image.width;
      const imgH = texture.image.height;
      const aspect = imgW / imgH;

      const drawH = BASE_HEIGHT;
      const drawW = BASE_HEIGHT * aspect;

      const geometry = new THREE.PlaneGeometry(drawW, drawH);
      const material = new THREE.MeshBasicMaterial({ 
        map: texture, 
        side: THREE.DoubleSide,
        transparent: true 
      });

      const mesh = new THREE.Mesh(geometry, material);
      
      // Calculate Position
      // Staggered depth: 0, -500, -1000...
      // Alternate Left/Right slightly or use randomness seeded by index
      const zPos = -index * Z_SPACING;
      
      // Simple alternating scatter
      // index 0: center
      // index 1: right
      // index 2: left
      // index 3: right low ...
      // Let's use pseudo-random based on index to deterministic placement
      const randX = Math.sin(index * 23.12) * SCATTER_X;
      const randY = Math.cos(index * 12.34) * SCATTER_Y;

      mesh.position.set(randX, randY, zPos);
      
      // No rotation - flat facing camera
      // mesh.rotation.set(0,0,0); 

      mesh.userData = {
        id: index,
        originalPos: new THREE.Vector3(randX, randY, zPos),
        width: drawW,
        height: drawH
      };

      group.add(mesh);
      meshes.push(mesh);
      itemData.push({ mesh, width: drawW, height: drawH, z: zPos });

      loaded++;
      setLoadedCount(loaded);
      
      if (loaded === urls.length) {
        setIsLoading(false);
      }
    };

    urls.forEach((url, i) => {
      textureLoader.load(
        url,
        (t) => onTextureLoad(t, i),
        undefined,
        (err) => {
          console.error("Texture error", err);
          loaded++;
          setLoadedCount(loaded);
          if (loaded === urls.length) setIsLoading(false);
        }
      );
    });

    // --- INTERACTION STATE ---
    
    // Scroll Movement
    let scrollPos = 0;
    let targetScrollPos = 0;
    // Limit scroll: from slightly before first image to slightly after last
    // Images are at 0, -500, ... -Z_SPACING * (N-1)
    // We want camera to travel from +600 down to - (N * 500)
    
    const MAX_SCROLL_DEPTH = (urls.length + 1) * Z_SPACING;
    
    // Focus State
    let focusedMesh: THREE.Mesh | null = null;
    let isFocused = false;
    
    // Camera Animation Targets
    const camTargetPos = new THREE.Vector3(0, 0, INITIAL_CAMERA_Z);
    const camLookAt = new THREE.Vector3(0, 0, -1000); // Look forward down the tunnel

    // Raycaster
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    // Event Handlers
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isFocused) {
        // If focused, scrolling breaks focus
        exitFocus();
      } else {
        // Move forward/backward
        // DeltaY > 0 (scroll down) -> Move forward (decrease Z)
        targetScrollPos -= e.deltaY * 1.5;
        
        // Clamp
        if (targetScrollPos > 0) targetScrollPos = 0; // Don't go too far back
        if (targetScrollPos < -MAX_SCROLL_DEPTH) targetScrollPos = -MAX_SCROLL_DEPTH;
      }
    };

    const onClick = (e: MouseEvent) => {
      if (mountRef.current) {
        const rect = mountRef.current.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(meshes);

        if (intersects.length > 0) {
          const clicked = intersects[0].object as THREE.Mesh;
          if (focusedMesh === clicked) {
            exitFocus(); // Toggle off
          } else {
            enterFocus(clicked);
          }
        } else {
          exitFocus();
        }
      }
    };

    const enterFocus = (mesh: THREE.Mesh) => {
      isFocused = true;
      focusedMesh = mesh;
      
      // Calculate target camera position: Directly in front of the image
      // Fit to screen logic
      const dist = getFitDistance(mesh.userData.height, mesh.userData.width);
      
      const meshPos = mesh.position.clone();
      // Target position is meshPos + Z offset (towards positive Z so we look at it)
      camTargetPos.copy(meshPos).add(new THREE.Vector3(0, 0, dist));
      
      // Look at the mesh center
      camLookAt.copy(meshPos);
    };

    const exitFocus = () => {
      isFocused = false;
      focusedMesh = null;
      // Reset LookAt to forward down the tunnel (relative to current scroll)
      // Actually, we just want to look straight ahead at (0, 0, currentZ - something)
      // We will handle this in animate loop
    };

    const getFitDistance = (h: number, w: number) => {
      const fovRad = (camera.fov * Math.PI) / 180;
      const aspect = window.innerWidth / window.innerHeight;
      
      const distV = (h / 2) / Math.tan(fovRad / 2);
      const distH = (w / 2) / Math.tan((fovRad * aspect) / 2);
      return Math.max(distV, distH) * 1.1; // 1.1x padding
    };

    // Listeners
    const container = mountRef.current;
    if (container) {
      container.addEventListener('wheel', onWheel, { passive: false });
      container.addEventListener('click', onClick);
    }

    // --- ANIMATION LOOP ---
    const animate = () => {
      requestAnimationFrame(animate);

      if (isFocused && focusedMesh) {
        // LERP Camera to Focus Position
        camera.position.lerp(camTargetPos, 0.08);
        
        // LERP LookAt (Control using OrbitControls-like logic or manual lookAt)
        // We need a current lookAt vector to tween
        const currentLook = new THREE.Vector3(0,0,-1); 
        camera.getWorldDirection(currentLook);
        
        // A simple way to tween lookAt is to tween a target point
        // camLookAt is our target point
        // We can't tween 'lookAt' directly, we tween the point we look at.
        // Let's store a 'currentLookAtPoint'
      } else {
        // Scroll Logic
        scrollPos += (targetScrollPos - scrollPos) * 0.1;
        
        // Camera moves along Z based on scroll
        // Base Z is INITIAL_CAMERA_Z. 
        // Scroll subtracts from Z.
        camera.position.z = INITIAL_CAMERA_Z + scrollPos;
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.1);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.1);

        // Look straight ahead
        camLookAt.set(0, 0, camera.position.z - 1000);
      }
      
      // Apply LookAt smoothing? 
      // For simplicity, just look at the target point. 
      // To make it smooth, we can lerp the target point.
      // But `camera.lookAt` is instant. 
      // Let's assume the transition is handled by position mostly.
      camera.lookAt(camLookAt);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (container) {
        container.removeEventListener('wheel', onWheel);
        container.removeEventListener('click', onClick);
      }
      window.removeEventListener('resize', handleResize);
      if (mountRef.current && mountRef.current.contains(renderer.domElement)) {
        mountRef.current.removeChild(renderer.domElement);
      }
      meshes.forEach(m => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      renderer.dispose();
    };

  }, [urls]);

  return (
    <>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white z-20">
          <div className="text-center">
            <p className="text-sm font-mono uppercase tracking-widest animate-pulse">
              Loading Gallery...
            </p>
            <p className="text-xs text-gray-400 mt-2">{loadedCount} / {totalImages}</p>
          </div>
        </div>
      )}
      
      <div 
        ref={mountRef} 
        className="w-full h-full bg-white relative z-10" 
        style={{ cursor: isLoading ? 'wait' : 'pointer' }}
      >
        <div className="absolute bottom-12 left-0 w-full text-center pointer-events-none opacity-50">
          <p className="text-xs uppercase tracking-widest text-gray-400">Scroll to Explore • Click to Focus</p>
        </div>
      </div>
    </>
  );
};

export default NeuralHelixGallery;

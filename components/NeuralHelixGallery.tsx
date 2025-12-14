
import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';

interface NeuralHelixGalleryProps {
  urls: string[];
}

const NeuralHelixGallery: React.FC<NeuralHelixGalleryProps> = ({ urls }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [loadedCount, setLoadedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const totalImages = urls.length;

  useEffect(() => {
    if (!mountRef.current) return;

    // --- SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    scene.fog = new THREE.Fog(0xffffff, 800, 3000);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 5000);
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

    const group = new THREE.Group();
    scene.add(group);

    const textureLoader = new THREE.TextureLoader();
    // Enable cross-origin for textures from githubusercontent
    textureLoader.setCrossOrigin('anonymous');

    const meshes: THREE.Mesh[] = [];
    const Z_SPACING = 500;
    const SCATTER_X = 250;
    const SCATTER_Y = 150;
    const BASE_HEIGHT = 280;

    let loaded = 0;

    const onTextureLoad = (texture: THREE.Texture, index: number) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearFilter;
      texture.generateMipmaps = false;

      const imgW = texture.image.width || 100;
      const imgH = texture.image.height || 100;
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
      const zPos = -index * Z_SPACING;
      const randX = Math.sin(index * 23.12) * SCATTER_X;
      const randY = Math.cos(index * 12.34) * SCATTER_Y;

      mesh.position.set(randX, randY, zPos);
      
      mesh.userData = {
        id: index,
        width: drawW,
        height: drawH
      };

      group.add(mesh);
      meshes.push(mesh);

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
          console.warn("Texture load failed for:", url, err);
          // Don't crash, just increment loaded so loading screen clears
          loaded++;
          setLoadedCount(loaded);
          if (loaded === urls.length) setIsLoading(false);
        }
      );
    });

    // --- INTERACTION ---
    let scrollPos = 0;
    let targetScrollPos = 0;
    const MAX_SCROLL_DEPTH = (urls.length + 1) * Z_SPACING;
    let focusedMesh: THREE.Mesh | null = null;
    let isFocused = false;
    
    const camTargetPos = new THREE.Vector3(0, 0, INITIAL_CAMERA_Z);
    const camLookAt = new THREE.Vector3(0, 0, -1000);
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isFocused) {
        exitFocus();
      } else {
        targetScrollPos -= e.deltaY * 1.5;
        if (targetScrollPos > 0) targetScrollPos = 0;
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
            exitFocus();
          } else {
            enterFocus(clicked);
          }
        } else {
          exitFocus();
        }
      }
    };

    const getFitDistance = (h: number, w: number) => {
      const fovRad = (camera.fov * Math.PI) / 180;
      const aspect = window.innerWidth / window.innerHeight;
      const distV = (h / 2) / Math.tan(fovRad / 2);
      const distH = (w / 2) / Math.tan((fovRad * aspect) / 2);
      return Math.max(distV, distH) * 1.1;
    };

    const enterFocus = (mesh: THREE.Mesh) => {
      isFocused = true;
      focusedMesh = mesh;
      const dist = getFitDistance(mesh.userData.height, mesh.userData.width);
      const meshPos = mesh.position.clone();
      camTargetPos.copy(meshPos).add(new THREE.Vector3(0, 0, dist));
      camLookAt.copy(meshPos);
    };

    const exitFocus = () => {
      isFocused = false;
      focusedMesh = null;
    };

    const container = mountRef.current;
    if (container) {
      container.addEventListener('wheel', onWheel, { passive: false });
      container.addEventListener('click', onClick);
    }

    const animate = () => {
      requestAnimationFrame(animate);

      if (isFocused && focusedMesh) {
        camera.position.lerp(camTargetPos, 0.08);
      } else {
        scrollPos += (targetScrollPos - scrollPos) * 0.1;
        camera.position.z = INITIAL_CAMERA_Z + scrollPos;
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.1);
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.1);
        camLookAt.set(0, 0, camera.position.z - 1000);
      }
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

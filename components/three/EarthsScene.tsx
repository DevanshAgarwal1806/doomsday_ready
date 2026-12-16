"use client";
/* eslint-disable react-hooks/immutability -- Three.js objects and uniforms are mutated every frame by design (R3F useFrame). */

import { Suspense, useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";

/* Real NASA-derived textures from Solar System Scope (CC BY 4.0), credited in the footer. */
const HI = { day: "/textures/earth_day_4k.jpg", night: "/textures/earth_night_4k.jpg", clouds: "/textures/earth_clouds_2k.jpg" };
const LO = { day: "/textures/2k_earth_daymap.jpg", night: "/textures/2k_earth_nightmap.jpg", clouds: "/textures/earth_clouds_2k.jpg" };

const SUN = new THREE.Vector3(-0.6, 0.35, 1).normalize();

const planetVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;
const planetFrag = /* glsl */ `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform vec3 sunDir;
  uniform vec3 tint;
  uniform float tintAmt;
  uniform float sat;
  uniform vec3 atmo;
  uniform float charge;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vViewDir;
  void main() {
    vec3 n = normalize(vNormalW);
    float l = dot(n, sunDir);
    float dayMix = smoothstep(-0.12, 0.28, l);
    vec3 day = texture2D(dayMap, vUv).rgb;
    float g = dot(day, vec3(0.299, 0.587, 0.114));
    day = mix(vec3(g), day, sat);
    day = mix(day, day * tint * 1.7, tintAmt);
    vec3 night = texture2D(nightMap, vUv).rgb * vec3(1.0, 0.82, 0.55) * 1.6;
    vec3 col = mix(night, day * (max(l, 0.0) * 1.35 + 0.04), dayMix);
    float fres = pow(1.0 - max(dot(n, normalize(vViewDir)), 0.0), 2.6);
    col += atmo * fres * (0.15 + 0.6 * dayMix);
    // incursion charge: green energy creeping in from the rim as worlds draw close
    col += vec3(0.25, 1.0, 0.55) * fres * charge * 1.4;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
const atmoVert = /* glsl */ `
  varying vec3 vN;
  void main() {
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const atmoFrag = /* glsl */ `
  uniform vec3 color;
  uniform float power;
  varying vec3 vN;
  void main() {
    float i = pow(max(0.72 - dot(vN, vec3(0.0, 0.0, 1.0)), 0.0), power);
    gl_FragColor = vec4(color, 1.0) * i * 1.15;
  }
`;

type EarthProps = {
  maps: { day: THREE.Texture; night: THREE.Texture; clouds: THREE.Texture };
  start: [number, number, number];
  end: [number, number, number];
  scale: number;
  tint: [number, number, number];
  tintAmt: number;
  sat: number;
  atmo: string;
  spin: number;
  tilt: number;
  progress: MutableRefObject<number>;
};

function Earth({ maps, start, end, scale, tint, tintAmt, sat, atmo, spin, tilt, progress }: EarthProps) {
  const group = useRef<THREE.Group>(null!);
  const body = useRef<THREE.Mesh>(null!);
  const clouds = useRef<THREE.Mesh>(null!);
  const s = useMemo(() => new THREE.Vector3(...start), [start]);
  const e = useMemo(() => new THREE.Vector3(...end), [end]);
  const uniforms = useMemo(
    () => ({
      dayMap: { value: maps.day },
      nightMap: { value: maps.night },
      sunDir: { value: SUN },
      tint: { value: new THREE.Vector3(...tint) },
      tintAmt: { value: tintAmt },
      sat: { value: sat },
      atmo: { value: new THREE.Color(atmo) },
      charge: { value: 0 },
    }),
    [maps, tint, tintAmt, sat, atmo],
  );
  const atmoUniforms = useMemo(() => ({ color: { value: new THREE.Color(atmo) }, power: { value: 3.2 } }), [atmo]);

  useFrame((_, dt) => {
    const p = THREE.MathUtils.smoothstep(progress.current, 0, 1);
    group.current.position.lerpVectors(s, e, p);
    body.current.rotation.y += dt * spin;
    clouds.current.rotation.y += dt * spin * 1.25;
    uniforms.charge.value = THREE.MathUtils.lerp(uniforms.charge.value, p, 0.08);
  });

  return (
    <group ref={group} scale={scale} rotation={[0, 0, tilt]}>
      <mesh ref={body}>
        <sphereGeometry args={[1, 96, 96]} />
        <shaderMaterial vertexShader={planetVert} fragmentShader={planetFrag} uniforms={uniforms} />
      </mesh>
      <mesh ref={clouds} scale={1.012}>
        <sphereGeometry args={[1, 72, 72]} />
        <meshLambertMaterial color="#ffffff" alphaMap={maps.clouds} transparent opacity={0.85} depthWrite={false} />
      </mesh>
      <mesh scale={1.16}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial
          vertexShader={atmoVert}
          fragmentShader={atmoFrag}
          uniforms={atmoUniforms}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          transparent
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/** The flare where the three worlds meet: grows as you scroll. */
function Rift({ progress }: { progress: MutableRefObject<number> }) {
  const ref = useRef<THREE.Mesh>(null!);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { t: { value: 0 }, p: { value: 0 } },
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `
          uniform float t; uniform float p; varying vec2 vUv;
          void main(){
            vec2 c = vUv - 0.5; float d = length(c);
            float a = atan(c.y, c.x);
            float rays = 0.55 + 0.45 * sin(a * 9.0 + t * 0.6) * sin(a * 5.0 - t * 0.4);
            float core = smoothstep(0.5, 0.0, d);
            float glow = pow(core, 3.0) * (0.35 + 0.65 * rays);
            vec3 col = mix(vec3(0.2, 1.0, 0.5), vec3(0.85, 1.0, 0.9), pow(core, 6.0));
            gl_FragColor = vec4(col * glow * (0.25 + p * 1.6), glow * (0.25 + p));
          }`,
      }),
    [],
  );
  useFrame(({ clock, camera }) => {
    mat.uniforms.t.value = clock.elapsedTime;
    mat.uniforms.p.value = THREE.MathUtils.lerp(mat.uniforms.p.value, progress.current, 0.06);
    ref.current.quaternion.copy(camera.quaternion);
    const sc = 3 + progress.current * 7;
    ref.current.scale.set(sc, sc, sc);
  });
  return (
    <mesh ref={ref} position={[0.4, 0.1, -3]} material={mat}>
      <planeGeometry args={[1, 1]} />
    </mesh>
  );
}

function Rig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.6, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.35, 0.03);
    camera.lookAt(0, 0, -3);
  });
  return null;
}

function Worlds({ progress, hi, onReady }: { progress: MutableRefObject<number>; hi: boolean; onReady?: () => void }) {
  const src = hi ? HI : LO;
  const [day, night, clouds] = useTexture([src.day, src.night, src.clouds]);
  // Textures are in (Suspense resolved). Wait two frames so the first textured frame is on screen.
  useEffect(() => {
    let id = requestAnimationFrame(() => { id = requestAnimationFrame(() => onReady?.()); });
    return () => cancelAnimationFrame(id);
  }, [onReady]);
  useMemo(() => {
    day.colorSpace = THREE.SRGBColorSpace;
    night.colorSpace = THREE.SRGBColorSpace;
    for (const t of [day, night, clouds]) t.anisotropy = 8;
  }, [day, night, clouds]);
  const maps = { day, night, clouds };
  return (
    <>
      {/* Earth-616: our MCU — true colour */}
      <Earth maps={maps} progress={progress} start={[-3.4, -1.5, 0]} end={[-1.55, -0.55, -1.2]} scale={2.3} tint={[1, 1, 1]} tintAmt={0} sat={1} atmo="#5fb4ff" spin={0.035} tilt={0.41} />
      {/* Earth-828: the Fantastic Four's retro-future world — warm amber */}
      <Earth maps={maps} progress={progress} start={[4.1, 2.1, -4]} end={[2.05, 0.9, -3.4]} scale={1.55} tint={[1.0, 0.78, 0.5]} tintAmt={0.6} sat={0.75} atmo="#ffb35a" spin={0.05} tilt={-0.3} />
      {/* Earth-10005: the Fox films' universe — bleached gold */}
      <Earth maps={maps} progress={progress} start={[2.6, -3.3, -7]} end={[1.25, -1.45, -4.6]} scale={1.25} tint={[1.0, 0.96, 0.62]} tintAmt={0.45} sat={0.55} atmo="#f2e477" spin={0.045} tilt={0.2} />
      <Rift progress={progress} />
    </>
  );
}

type SceneProps = {
  progress: MutableRefObject<number>;
  /** 0–1 as the Earth textures download. */
  onLoadProgress?: (p: number) => void;
  /** Called once the textured Earths have rendered. */
  onReady?: () => void;
};

export default function EarthsScene({ progress, onLoadProgress, onReady }: SceneProps) {
  const hi = typeof window !== "undefined" && window.innerWidth > 900;
  useEffect(() => {
    const m = THREE.DefaultLoadingManager;
    const prev = m.onProgress;
    m.onProgress = (_url, loaded, total) => onLoadProgress?.(total ? loaded / total : 0);
    return () => { m.onProgress = prev; };
  }, [onLoadProgress]);
  return (
    <Canvas
      dpr={[1, hi ? 1.75 : 1.25]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <directionalLight position={[SUN.x * 10, SUN.y * 10, SUN.z * 10]} intensity={2.2} />
      <ambientLight intensity={0.08} />
      <Stars radius={120} depth={60} count={hi ? 6000 : 2500} factor={4} saturation={0} fade speed={0.6} />
      <Suspense fallback={null}>
        <Worlds progress={progress} hi={hi} onReady={onReady} />
      </Suspense>
      <Rig />
      <EffectComposer multisampling={0}>
        <Bloom intensity={0.55} luminanceThreshold={0.7} luminanceSmoothing={0.25} mipmapBlur />
        <Vignette eskil={false} offset={0.25} darkness={0.75} />
      </EffectComposer>
    </Canvas>
  );
}

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const COUNT = 120
const LINK_DIST = 28
const BOUNDS_X = 95
const BOUNDS_Y = 58
const MAX_LINES = COUNT * 12

export function HeroCanvas({ dark = true }: { dark?: boolean }) {
	const mountRef = useRef<HTMLDivElement>(null)

	useEffect(() => {
		const mount = mountRef.current
		if (!mount) return

		// Renderer
		const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
		renderer.setSize(mount.clientWidth, mount.clientHeight)
		renderer.setClearColor(0x000000, 0)
		mount.appendChild(renderer.domElement)

		const scene = new THREE.Scene()
		const camera = new THREE.PerspectiveCamera(
			55,
			mount.clientWidth / mount.clientHeight,
			0.1,
			1000
		)
		camera.position.set(0, 0, 90)

		// Colors adapt to theme
		const dotColor = dark ? 0x60a5fa : 0x1d4ed8
		const lineColor = dark ? 0x2563eb : 0x2563eb

		// Particle positions + velocities (Float32Arrays for perf)
		const pos = new Float32Array(COUNT * 3)
		const vel = new Float32Array(COUNT * 3)
		for (let i = 0; i < COUNT; i++) {
			pos[i * 3] = (Math.random() - 0.5) * BOUNDS_X * 2
			pos[i * 3 + 1] = (Math.random() - 0.5) * BOUNDS_Y * 2
			pos[i * 3 + 2] = (Math.random() - 0.5) * 20
			vel[i * 3] = (Math.random() - 0.5) * 0.055
			vel[i * 3 + 1] = (Math.random() - 0.5) * 0.055
			vel[i * 3 + 2] = 0
		}

		// Points (particles)
		const ptGeo = new THREE.BufferGeometry()
		const ptAttr = new THREE.BufferAttribute(pos, 3)
		ptGeo.setAttribute('position', ptAttr)
		const ptMat = new THREE.PointsMaterial({
			color: dotColor,
			size: 1.3,
			transparent: true,
			opacity: dark ? 0.45 : 0.55,
		})
		scene.add(new THREE.Points(ptGeo, ptMat))

		// Line segments
		const lineArr = new Float32Array(MAX_LINES * 6)
		const lineGeo = new THREE.BufferGeometry()
		const lineAttr = new THREE.BufferAttribute(lineArr, 3)
		lineAttr.setUsage(THREE.DynamicDrawUsage)
		lineGeo.setAttribute('position', lineAttr)
		const lineMat = new THREE.LineBasicMaterial({
			color: lineColor,
			transparent: true,
			opacity: dark ? 0.16 : 0.20,
		})
		scene.add(new THREE.LineSegments(lineGeo, lineMat))

		// Mouse parallax
		let targetX = 0
		let targetY = 0
		const onMouse = (e: MouseEvent) => {
			targetX = (e.clientX / window.innerWidth - 0.5) * 18
			targetY = (e.clientY / window.innerHeight - 0.5) * -11
		}
		window.addEventListener('mousemove', onMouse)

		// Resize
		const onResize = () => {
			const w = mount.clientWidth
			const h = mount.clientHeight
			camera.aspect = w / h
			camera.updateProjectionMatrix()
			renderer.setSize(w, h)
		}
		window.addEventListener('resize', onResize)

		let raf: number

		function tick() {
			raf = requestAnimationFrame(tick)

			// Camera parallax (smooth lerp)
			camera.position.x += (targetX - camera.position.x) * 0.04
			camera.position.y += (targetY - camera.position.y) * 0.04
			camera.lookAt(0, 0, 0)

			// Advance particles
			for (let i = 0; i < COUNT; i++) {
				pos[i * 3] += vel[i * 3]
				pos[i * 3 + 1] += vel[i * 3 + 1]
				if (Math.abs(pos[i * 3]) > BOUNDS_X) vel[i * 3] *= -1
				if (Math.abs(pos[i * 3 + 1]) > BOUNDS_Y) vel[i * 3 + 1] *= -1
			}
			ptAttr.needsUpdate = true

			// Build line segments between close particles
			let seg = 0
			for (let i = 0; i < COUNT && seg < MAX_LINES; i++) {
				const ax = pos[i * 3]
				const ay = pos[i * 3 + 1]
				const az = pos[i * 3 + 2]
				for (let j = i + 1; j < COUNT && seg < MAX_LINES; j++) {
					const dx = ax - pos[j * 3]
					const dy = ay - pos[j * 3 + 1]
					if (Math.sqrt(dx * dx + dy * dy) < LINK_DIST) {
						const b = seg * 6
						lineArr[b] = ax
						lineArr[b + 1] = ay
						lineArr[b + 2] = az
						lineArr[b + 3] = pos[j * 3]
						lineArr[b + 4] = pos[j * 3 + 1]
						lineArr[b + 5] = pos[j * 3 + 2]
						seg++
					}
				}
			}
			lineAttr.needsUpdate = true
			lineGeo.setDrawRange(0, seg * 2)

			renderer.render(scene, camera)
		}

		tick()

		return () => {
			cancelAnimationFrame(raf)
			window.removeEventListener('resize', onResize)
			window.removeEventListener('mousemove', onMouse)
			if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
			ptGeo.dispose()
			ptMat.dispose()
			lineGeo.dispose()
			lineMat.dispose()
			renderer.dispose()
		}
	}, [dark])

	return <div ref={mountRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
}

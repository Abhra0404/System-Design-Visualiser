import { useState, useRef, useCallback } from 'react'

const PALETTE = [
	{ type: 'load-balancer', label: 'Load Balancer', icon: '🔄' },
	{ type: 'cdn', label: 'CDN', icon: '🌐' },
	{ type: 'api-server', label: 'API Server', icon: '🖥️' },
	{ type: 'cache', label: 'Cache', icon: '⚡' },
	{ type: 'database', label: 'Database', icon: '🗄️' },
	{ type: 'message-queue', label: 'Queue', icon: '📬' },
]

type PlacedNode = {
	uid: string
	type: string
	label: string
	icon: string
	x: number
	y: number
}

export function MiniPlayground({ dark = true }: { dark?: boolean }) {
	const [nodes, setNodes] = useState<PlacedNode[]>([])
	const canvasRef = useRef<HTMLDivElement>(null)
	const dragRef = useRef<{ uid: string; ox: number; oy: number } | null>(null)

	function handleDragOver(e: React.DragEvent) {
		e.preventDefault()
		e.dataTransfer.dropEffect = 'copy'
	}

	function handleDrop(e: React.DragEvent) {
		e.preventDefault()
		const type = e.dataTransfer.getData('text/plain')
		const item = PALETTE.find((p) => p.type === type)
		if (!item || !canvasRef.current) return
		const rect = canvasRef.current.getBoundingClientRect()
		setNodes((prev) => [
			...prev,
			{
				uid: `${type}-${Date.now()}`,
				type,
				label: item.label,
				icon: item.icon,
				x: Math.max(0, e.clientX - rect.left - 64),
				y: Math.max(0, e.clientY - rect.top - 28),
			},
		])
	}

	const handleNodeMouseDown = useCallback((e: React.MouseEvent, uid: string) => {
		e.preventDefault()
		const el = e.currentTarget as HTMLElement
		const rect = el.getBoundingClientRect()
		dragRef.current = { uid, ox: e.clientX - rect.left, oy: e.clientY - rect.top }

		function onMove(ev: MouseEvent) {
			if (!dragRef.current || !canvasRef.current) return
			const cr = canvasRef.current.getBoundingClientRect()
			setNodes((prev) =>
				prev.map((n) =>
					n.uid === dragRef.current!.uid
						? {
								...n,
								x: Math.max(0, Math.min(cr.width - 130, ev.clientX - cr.left - dragRef.current!.ox)),
								y: Math.max(0, Math.min(cr.height - 56, ev.clientY - cr.top - dragRef.current!.oy)),
							}
						: n
				)
			)
		}

		function onUp() {
			dragRef.current = null
			window.removeEventListener('mousemove', onMove)
			window.removeEventListener('mouseup', onUp)
		}

		window.addEventListener('mousemove', onMove)
		window.addEventListener('mouseup', onUp)
	}, [])

	function handleClear() {
		setNodes([])
	}

	return (
		<div className={`MiniPlay${dark ? '' : ' MiniPlay--light'}`}>
			<div className="MiniPlay-palette">
				{PALETTE.map((item) => (
					<div
						key={item.type}
						className="MiniPlay-chip"
						draggable
						onDragStart={(e) => {
							e.dataTransfer.setData('text/plain', item.type)
							e.dataTransfer.effectAllowed = 'copy'
						}}
					>
						<span className="MiniPlay-chipIcon">{item.icon}</span>
						<span className="MiniPlay-chipLabel">{item.label}</span>
					</div>
				))}
			</div>

			<div
				ref={canvasRef}
				className="MiniPlay-canvas"
				onDragOver={handleDragOver}
				onDrop={handleDrop}
			>
				{nodes.length === 0 ? (
					<div className="MiniPlay-empty">
						<span>Drag components here to build your system</span>
					</div>
				) : (
					<>
						{nodes.map((n) => (
							<div
								key={n.uid}
								className="MiniPlay-node"
								style={{ left: n.x, top: n.y }}
								onMouseDown={(e) => handleNodeMouseDown(e, n.uid)}
							>
								<span className="MiniPlay-nodeIcon">{n.icon}</span>
								<span className="MiniPlay-nodeLabel">{n.label}</span>
							</div>
						))}
						<button className="MiniPlay-clearBtn" onClick={handleClear} type="button">
							Clear
						</button>
					</>
				)}
			</div>
		</div>
	)
}

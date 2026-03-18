import { useSync } from '@tldraw/sync'
import { useRef, useState, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { Editor, Tldraw } from 'tldraw'
import {
	SYSTEM_COMPONENT_TYPE,
	SystemComponentUtil,
} from '../components/custom-shapes/SystemComponentUtil'
import { getBookmarkPreview } from '../getBookmarkPreview'
import {
	SYSTEM_DESIGN_LIBRARY,
	SystemDesignTool,
	searchSystemDesignTools,
} from '../lib/systemDesignLibrary'
import { getLocalStorageItem, setLocalStorageItem } from '../localStorage'
import { multiplayerAssetStore } from '../multiplayerAssetStore'

function LightBackground() {
	return (
		<div
			style={{
				position: 'absolute',
				inset: 0,
				backgroundColor: '#f8fafc',
				backgroundImage: 'radial-gradient(circle, #94a3b8 1px, transparent 1px)',
				backgroundSize: '24px 24px',
			}}
		/>
	)
}

function DarkBackground() {
	return (
		<div
			style={{
				position: 'absolute',
				inset: 0,
				backgroundColor: '#0a0a0a',
				backgroundImage: 'radial-gradient(circle, #2a2a2a 1px, transparent 1px)',
				backgroundSize: '24px 24px',
			}}
		/>
	)
}

const LIGHT_CANVAS = { Background: LightBackground }
const DARK_CANVAS = { Background: DarkBackground }

export function Room() {
	const { roomId } = useParams<{ roomId: string }>()
	const [search, setSearch] = useState('')
	const [selectedComponent, setSelectedComponent] = useState<SystemDesignTool>(
		SYSTEM_DESIGN_LIBRARY[0]
	)
	const [didCopy, setDidCopy] = useState(false)
	const [isDragOver, setIsDragOver] = useState(false)
	const [dark, setDark] = useState(() => getLocalStorageItem('canvas-dark') === 'true')
	const editorRef = useRef<Editor | null>(null)

	const store = useSync({
		uri: `${window.location.origin}/api/connect/${roomId}`,
		assets: multiplayerAssetStore,
	})

	const filteredComponents = searchSystemDesignTools(search)

	function handleCopyLink() {
		navigator.clipboard.writeText(window.location.href)
		setDidCopy(true)
		window.setTimeout(() => setDidCopy(false), 1200)
	}

	function toggleDark() {
		setDark((prev) => {
			const next = !prev
			setLocalStorageItem('canvas-dark', next ? 'true' : 'false')
			return next
		})
	}

	function handleAddComponent() {
		const editor = editorRef.current
		if (!editor) return
		const center = editor.getViewportPageBounds().center
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		editor.createShape<any>({
			type: SYSTEM_COMPONENT_TYPE,
			x: center.x - 80,
			y: center.y - 50,
			props: {
				label: selectedComponent.label,
				componentType: selectedComponent.componentType,
				tech: selectedComponent.tech,
				capacity: selectedComponent.capacity,
				latencyMs: selectedComponent.latencyMs,
			},
		})
	}

	const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault()
		setIsDragOver(false)
		const editor = editorRef.current
		if (!editor) return
		const id = e.dataTransfer.getData('text/plain')
		const item = SYSTEM_DESIGN_LIBRARY.find((t) => t.id === id)
		if (!item) return
		const pagePos = editor.screenToPage({ x: e.clientX, y: e.clientY })
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		editor.createShape<any>({
			type: SYSTEM_COMPONENT_TYPE,
			x: pagePos.x - 80,
			y: pagePos.y - 50,
			props: {
				label: item.label,
				componentType: item.componentType,
				tech: item.tech,
				capacity: item.capacity,
				latencyMs: item.latencyMs,
			},
		})
	}, [])

	return (
		<div className={`RoomBuilder${dark ? ' RoomBuilder--dark' : ''}`}>
			<aside className="RoomBuilder-leftPanel">
				<div>
					<h1>Zyntra</h1>
					<p className="RoomBuilder-roomId">Room {roomId}</p>
					<input
						value={search}
						onChange={(event) => setSearch(event.target.value)}
						className="RoomBuilder-search"
						placeholder="Search components"
					/>
					<div className="RoomBuilder-libraryList">
						{filteredComponents.map((item) => (
							<button
								key={item.id}
								type="button"
								draggable
								onDragStart={(e) => {
									e.dataTransfer.setData('text/plain', item.id)
									e.dataTransfer.effectAllowed = 'copy'
									setSelectedComponent(item)
								}}
								className={item.id === selectedComponent.id ? 'is-active' : ''}
								onClick={() => setSelectedComponent(item)}
							>
								{item.icon} {item.label}
							</button>
						))}
					</div>
				</div>
				<button type="button" className="RoomBuilder-addBtn" onClick={handleAddComponent}>
					+ Add Component
				</button>
			</aside>

			<div className="RoomBuilder-main">
				<header className="RoomBuilder-topbar">
					<div>
						<h2>Untitled Design</h2>
						<p>{selectedComponent.label} selected</p>
					</div>
					<div className="RoomBuilder-actions">
						<button
							type="button"
							className="RoomBuilder-themeToggle"
							onClick={toggleDark}
							aria-label="Toggle dark mode"
						>
							{dark ? '☀' : '☾'}
						</button>
						<button type="button" className="RoomBuilder-outlineBtn" onClick={handleCopyLink}>
							{didCopy ? 'Copied' : 'Copy Link'}
						</button>
						<button type="button" className="RoomBuilder-outlineBtn">
							Save
						</button>
						<button type="button" className="RoomBuilder-solidBtn">
							Run Simulation
						</button>
					</div>
				</header>

				<div
					className={`RoomBuilder-canvas${isDragOver ? ' is-drag-over' : ''}`}
					onDragOver={(e) => {
						e.preventDefault()
						e.dataTransfer.dropEffect = 'copy'
						setIsDragOver(true)
					}}
					onDragLeave={() => setIsDragOver(false)}
					onDrop={handleDrop}
				>
					<Tldraw
						shapeUtils={[SystemComponentUtil]}
						store={store}
						components={dark ? DARK_CANVAS : LIGHT_CANVAS}
						options={{ deepLinks: true }}
						onMount={(editor) => {
							editorRef.current = editor
							editor.registerExternalAssetHandler('url', getBookmarkPreview)
						}}
					/>
				</div>
			</div>

			<aside className="RoomBuilder-rightPanel">
				<h3>Properties</h3>
				<p className="RoomBuilder-panelLabel">Selected: {selectedComponent.label}</p>
				<div className="RoomBuilder-field">
					<label>Latency</label>
					<input
						key={`${selectedComponent.id}-lat`}
						placeholder="20ms"
						defaultValue={`${selectedComponent.latencyMs}ms`}
					/>
				</div>
				<div className="RoomBuilder-field">
					<label>Capacity</label>
					<input
						key={`${selectedComponent.id}-cap`}
						placeholder="1000 req/s"
						defaultValue={`${selectedComponent.capacity} req/s`}
					/>
				</div>
				<div className="RoomBuilder-field">
					<label>Kind</label>
					<input
						key={`${selectedComponent.id}-kind`}
						placeholder="Kind"
						defaultValue={selectedComponent.kind}
					/>
				</div>
				<button type="button" className="RoomBuilder-solidBtn RoomBuilder-applyBtn">
					Apply Changes
				</button>
			</aside>
		</div>
	)
}

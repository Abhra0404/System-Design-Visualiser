import { HTMLContainer, Rectangle2d, ShapeUtil, T, type TLBaseShape } from 'tldraw'
import { type SystemComponentType } from '../../lib/systemDesignLibrary'

export const SYSTEM_COMPONENT_TYPE = 'system-component' as const

type SystemComponentShape = TLBaseShape<
	typeof SYSTEM_COMPONENT_TYPE,
	{
		w: number
		h: number
		label: string
		componentType: SystemComponentType
		tech: string
		capacity: number
		latencyMs: number
	}
>

const ICON_MAP: Record<SystemComponentType, string> = {
	'load-balancer': '🔄',
	cdn: '🌐',
	cache: '⚡',
	database: '🗄️',
	'api-server': '🖥️',
	'message-queue': '📬',
	microservice: '🧩',
	client: '💻',
	browser: '🌍',
	user: '👤',
	'object-storage': '📦',
	'serverless-function': 'λ',
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export class SystemComponentUtil extends ShapeUtil<any> {
	static override type = SYSTEM_COMPONENT_TYPE

	static override props = {
		w: T.number,
		h: T.number,
		label: T.string,
		componentType: T.string,
		tech: T.string,
		capacity: T.number,
		latencyMs: T.number,
	}

	override getDefaultProps(): SystemComponentShape['props'] {
		return {
			w: 160,
			h: 100,
			label: 'Component',
			componentType: 'api-server',
			tech: '',
			capacity: 0,
			latencyMs: 0,
		}
	}

	override getGeometry(shape: SystemComponentShape) {
		return new Rectangle2d({
			width: shape.props.w,
			height: shape.props.h,
			isFilled: true,
		})
	}

	override component(shape: SystemComponentShape) {
		const { w, h, label, tech, componentType } = shape.props
		const icon = ICON_MAP[componentType] ?? '❓'

		return (
			<HTMLContainer
				style={{
					pointerEvents: 'all',
					width: w,
					height: h,
					background: '#0f172a',
					border: '2px solid #3b82f6',
					borderRadius: 12,
					padding: 12,
					color: 'white',
					fontFamily: 'system-ui, sans-serif',
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					justifyContent: 'center',
					gap: 6,
					boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
					overflow: 'hidden',
				}}
			>
				<div style={{ fontSize: 28 }}>{icon}</div>
				<div style={{ fontWeight: 'bold', fontSize: 14 }}>{label}</div>
				{tech && <div style={{ fontSize: 11, opacity: 0.7 }}>{tech}</div>}
				<div style={{ fontSize: 10, opacity: 0.5 }}>
					{shape.props.capacity} RPS · {shape.props.latencyMs}ms
				</div>
			</HTMLContainer>
		)
	}

	override indicator(shape: SystemComponentShape) {
		return <rect width={shape.props.w} height={shape.props.h} rx={12} />
	}

	override canResize() {
		return true
	}
}

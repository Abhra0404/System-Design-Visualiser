import { HTMLContainer, Rectangle2d, ShapeUtil, T, type TLBaseShape } from 'tldraw'

const SYSTEM_NODE_TYPE = 'system-node'

type SystemNodeShape = TLBaseShape<
  typeof SYSTEM_NODE_TYPE,
  {
    w: number
    h: number
    label: string          // e.g. "API Gateway"
    tech: string           // e.g. "Kong / AWS ALB"
    capacity: number       // RPS
    latencyMs: number
  }
>

export class SystemNodeUtil extends ShapeUtil<any> {
  static override type = SYSTEM_NODE_TYPE

  static override props = {
    w: T.number,
    h: T.number,
    label: T.string,
    tech: T.string,
    capacity: T.number,
    latencyMs: T.number,
  }

  override getDefaultProps(): SystemNodeShape['props'] {
    return {
      w: 180,
      h: 120,
      label: 'New Component',
      tech: '',
      capacity: 1000,
      latencyMs: 50,
    }
  }

  override getGeometry(shape: SystemNodeShape) {
    return new Rectangle2d({
      width: shape.props.w,
      height: shape.props.h,
      isFilled: true,
    })
  }

  override component(shape: SystemNodeShape) {
    return (
      <HTMLContainer
        style={{
          pointerEvents: 'all',
          background: '#1e293b',
          border: '2px solid #3b82f6',
          borderRadius: 8,
          padding: 12,
          color: 'white',
          fontFamily: 'system-ui',
        }}
      >
        <div style={{ fontWeight: 'bold' }}>{shape.props.label}</div>
        <div style={{ fontSize: 12, opacity: 0.8 }}>
          {shape.props.tech || '—'}
        </div>
        <div style={{ fontSize: 11, marginTop: 8 }}>
          {shape.props.capacity} RPS • {shape.props.latencyMs}ms
        </div>
      </HTMLContainer>
    )
  }

  override indicator(shape: SystemNodeShape) {
    return <rect width={shape.props.w} height={shape.props.h} rx={8} />
  }

  // Optional: make it resizable, etc.
}
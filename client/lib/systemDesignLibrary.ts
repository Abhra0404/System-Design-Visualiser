export type SystemComponentType =
	| 'load-balancer'
	| 'cdn'
	| 'cache'
	| 'database'
	| 'api-server'
	| 'message-queue'
	| 'microservice'
	| 'client'
	| 'browser'
	| 'user'
	| 'object-storage'
	| 'serverless-function'

export type SystemDesignTool = {
	id: string
	label: string
	componentType: SystemComponentType
	icon: string
	tech: string
	latencyMs: number
	capacity: number
	kind: string
}

export const SYSTEM_DESIGN_LIBRARY: SystemDesignTool[] = [
	{
		id: 'load-balancer',
		label: 'Load Balancer',
		componentType: 'load-balancer',
		icon: '🔄',
		tech: 'AWS ALB',
		latencyMs: 12,
		capacity: 8000,
		kind: 'Network',
	},
	{
		id: 'cdn',
		label: 'CDN',
		componentType: 'cdn',
		icon: '🌐',
		tech: 'CloudFront',
		latencyMs: 18,
		capacity: 12000,
		kind: 'Edge',
	},
	{
		id: 'api-server',
		label: 'API Server',
		componentType: 'api-server',
		icon: '🖥️',
		tech: 'Node.js',
		latencyMs: 24,
		capacity: 3500,
		kind: 'Service',
	},
	{
		id: 'microservice',
		label: 'Microservice',
		componentType: 'microservice',
		icon: '🧩',
		tech: 'Go',
		latencyMs: 30,
		capacity: 2200,
		kind: 'Service',
	},
	{
		id: 'cache',
		label: 'Cache',
		componentType: 'cache',
		icon: '⚡',
		tech: 'Redis',
		latencyMs: 4,
		capacity: 10000,
		kind: 'Data',
	},
	{
		id: 'database',
		label: 'Database',
		componentType: 'database',
		icon: '🗄️',
		tech: 'PostgreSQL',
		latencyMs: 42,
		capacity: 1800,
		kind: 'Data',
	},
	{
		id: 'message-queue',
		label: 'Message Queue',
		componentType: 'message-queue',
		icon: '📬',
		tech: 'Kafka',
		latencyMs: 14,
		capacity: 5000,
		kind: 'Async',
	},
	{
		id: 'object-storage',
		label: 'Object Storage',
		componentType: 'object-storage',
		icon: '📦',
		tech: 'S3',
		latencyMs: 35,
		capacity: 2600,
		kind: 'Storage',
	},
	{
		id: 'serverless-function',
		label: 'Serverless Function',
		componentType: 'serverless-function',
		icon: 'λ',
		tech: 'Cloudflare Workers',
		latencyMs: 20,
		capacity: 4500,
		kind: 'Compute',
	},
	{
		id: 'client',
		label: 'Client',
		componentType: 'client',
		icon: '💻',
		tech: 'Web App',
		latencyMs: 8,
		capacity: 1500,
		kind: 'Frontend',
	},
	{
		id: 'browser',
		label: 'Browser',
		componentType: 'browser',
		icon: '🌍',
		tech: 'Chrome',
		latencyMs: 9,
		capacity: 1400,
		kind: 'Frontend',
	},
	{
		id: 'user',
		label: 'User',
		componentType: 'user',
		icon: '👤',
		tech: 'Human',
		latencyMs: 0,
		capacity: 1,
		kind: 'Actor',
	},
]

export function searchSystemDesignTools(query: string): SystemDesignTool[] {
	const normalized = query.trim().toLowerCase()
	if (!normalized) return SYSTEM_DESIGN_LIBRARY
	return SYSTEM_DESIGN_LIBRARY.filter((tool) => {
		return (
			tool.label.toLowerCase().includes(normalized) ||
			tool.tech.toLowerCase().includes(normalized) ||
			tool.kind.toLowerCase().includes(normalized)
		)
	})
}

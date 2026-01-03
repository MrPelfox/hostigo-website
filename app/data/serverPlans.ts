import plansData from './plans.json'

// Types
export interface Location {
  code: string
  name: string
  flag: string
  city: string
}

export interface CPU {
  cores: number
  type: string
  frequency: string | null
  model?: string
}

export interface RAM {
  size: number
  unit: string
  type: string
}

export interface Storage {
  size: number
  unit: string
  type: string
  disks?: number
}

export interface Traffic {
  size: number | null
  unit: string
}

export interface Port {
  speed: number
  unit: string
}

export interface ServerPlan {
  id: string
  name: string
  cpu: CPU
  ram: RAM
  storage: Storage
  traffic: Traffic
  port: Port
  priceTRY: number
  priceUSD: number
  location: string
  popular: boolean
  orderUrl: string
}

export interface ServerCategory {
  id: string
  name: string
  slug: string
  subtitle: string
  description: string
  availableLocations: string[]
  plans: ServerPlan[]
}

// Data
export const locations = plansData.locations as Record<string, Location>
export const categories = plansData.categories as Record<string, ServerCategory>

// Helper functions
export const getLocationLabel = (code: string): string => {
  const loc = locations[code]
  return loc ? `${loc.flag} ${loc.name}` : code
}

export const getLocationOptions = (availableLocations: string[]) => {
  const options = [{ value: 'all', label: 'Tüm Lokasyonlar' }]
  availableLocations.forEach(code => {
    const loc = locations[code]
    if (loc) {
      options.push({ value: code, label: `${loc.flag} ${loc.city}` })
    }
  })
  return options
}

export const formatCPU = (cpu: CPU): string => {
  let str = `${cpu.cores} ${cpu.type}`
  if (cpu.frequency) str += ` @ ${cpu.frequency}`
  return str
}

export const formatRAM = (ram: RAM): string => {
  return `${ram.size} ${ram.unit} ${ram.type}`
}

export const formatStorage = (storage: Storage): string => {
  const size = storage.size >= 1000 ? `${storage.size / 1000} TB` : `${storage.size} ${storage.unit}`
  const prefix = storage.disks ? `${storage.disks}x ` : ''
  return `${prefix}${size} ${storage.type}`
}

export const formatTraffic = (traffic: Traffic): string => {
  if (traffic.size === null) return 'Unlimited'
  return `${traffic.size} ${traffic.unit}`
}

export const formatPort = (port: Port): string => {
  return `${port.speed} ${port.unit}`
}

// Category getters
export const vpsPlans = categories.vps
export const ryzenPlans = categories.ryzen
export const germanyPlans = categories.germany
export const dedicatedPlans = categories.dedicated
export const cpanelPlans = categories.cpanel
export const pleskPlans = categories.plesk
export const resellerPlans = categories.reseller
export const minecraftPlans = categories.minecraft
export const csgoPlans = categories.csgo

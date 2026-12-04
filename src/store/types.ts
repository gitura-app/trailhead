export interface Stage {
  from: string
  to: string
  km: number
}

export interface Trip {
  id: string
  name: string
  stages: Stage[]
}

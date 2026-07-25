export interface Stats {
  comunidades: number;
  agricultores: number;
  hectareas: number;
  cantones: number;
  hectareasPorCanton: { canton: string; total_hectareas: number }[];
}
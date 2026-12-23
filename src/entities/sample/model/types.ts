/** Образец PDF из `/api/samples`. */
export interface Sample {
  id: string
  filename: string
  title: string
  category: string
  categoryTitle: string
  description: string
  contentType: string
  size: number
  updatedAt: string
  url: string
  downloadUrl: string
  watermarked: boolean
}

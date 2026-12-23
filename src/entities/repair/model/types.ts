/** Значение ячейки документа: сервер задаёт поля и их типы. */
export type RepairCell = string | number | string[] | null | undefined

/** Строка таблицы документов на ремонт: ключи приходят с сервера. */
export interface RepairRow {
  [key: string]: RepairCell
}

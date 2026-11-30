/** Значение ячейки счёта: сервер задаёт и названия колонок, и их типы. */
export type InvoiceCell = string | number | string[] | null | undefined

/** Строка таблицы счетов: ключи приходят с сервера и являются названиями колонок. */
export interface InvoiceRow {
  [key: string]: InvoiceCell
}

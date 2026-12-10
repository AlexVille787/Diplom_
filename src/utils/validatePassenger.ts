import type { PassengerData } from '../types/booking'

export function validatePassenger(passenger: PassengerData): string[] {
  const errors: string[] = []
  if (!passenger.lastName.trim()) errors.push('Укажите фамилию.')
  if (!passenger.firstName.trim()) errors.push('Укажите имя.')
  if (!passenger.patronymic.trim()) errors.push('Укажите отчество.')
  if (!passenger.birthday) errors.push('Укажите дату рождения.')
  if (passenger.documentType === 'passport') {
    if (!/^\d{4}$/.test(passenger.docSeries.trim()))
      errors.push('Серия паспорта должна содержать 4 цифры.')
    if (!/^\d{6}$/.test(passenger.docNumber.trim()))
      errors.push('Номер паспорта должен содержать 6 цифр.')
  } else if (!/^[0-9A-Za-zА-Яа-я\s-]{6,}$/.test(passenger.docNumber.trim())) {
    errors.push(
      'Номер свидетельства о рождении указан некорректно. Пример: VIII-ЫП-123456',
    )
  }
  return errors
}

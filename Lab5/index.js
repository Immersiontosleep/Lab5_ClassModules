import { ElectronicMedicalRecord } from './ElectronicMedicalRecord.js';

const record1 = new ElectronicMedicalRecord(
    "Иванов Иван Иванович",
    "Гипертония, хроническая форма",
    new Date(2024, 0, 15),
    true
);

const record2 = new ElectronicMedicalRecord(
    "Петрова Мария Сергеевна",
    "Сахарный диабет 2 типа",
    new Date(2024, 2, 10),
    false
);

const recordsArray = [record1, record2];

console.log("=== Демонстрация работы с медицинскими картами ===");

recordsArray.forEach((record, index) => {
    console.log(`\n--- Карта ${index + 1} ---`);
    record.show();
});

console.log("\n=== Проверка методов ===");

const originalRecord = recordsArray[0];
const clonedRecord = ElectronicMedicalRecord.clone(originalRecord);

console.log("Оригинал и клон - один объект?", originalRecord === clonedRecord);
console.log("Клонированная карта:");
clonedRecord.show();

const copyRecord = originalRecord.copy();
console.log("\nКопия и оригинал - один объект?", originalRecord === copyRecord);

console.log("\n=== Обновление диагноза ===");
const needsUpdate = originalRecord.updateIfNeeded();
console.log("Требовалось обновление?", needsUpdate);

console.log("\n=== Удаление записи ===");
const deletedRecord = record2.delete();
console.log("Удаленная запись:", deletedRecord);

console.log("\n=== Проверка сеттеров и геттеров ===");
try {
    record1.patientName = "Сидоров Алексей";
    record1.diagnosis = "Обновленный диагноз";
    record1.isDigitalSignature = false;
    console.log("Обновленные данные:");
    record1.show();
} catch (error) {
    console.error("Ошибка:", error.message);
}
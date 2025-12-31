import { MedicalRecord } from './MedicalRecord.js';

export class ElectronicMedicalRecord extends MedicalRecord {
    #isDigitalSignature;
    
    constructor(patientName = "", diagnosis = "", lastVisitDate = null, isDigitalSignature = false) {
        super(patientName, diagnosis, lastVisitDate);
        this.#isDigitalSignature = isDigitalSignature;
    }
    
    get isDigitalSignature() {
        return this.#isDigitalSignature;
    }
    
    set isDigitalSignature(value) {
        if (typeof value === 'boolean') {
            this.#isDigitalSignature = value;
        } else {
            throw new Error("Цифровая подпись должна быть логическим значением");
        }
    }
    
    show() {
        console.log("Электронная медицинская карта:");
        console.log(`Пациент: ${this.patientName}`);
        console.log(`Диагноз: ${this.diagnosis}`);
        console.log(`Последний визит: ${this.lastVisitDate.toLocaleDateString()}`);
        console.log(`Цифровая подпись: ${this.#isDigitalSignature ? "Есть" : "Нет"}`);
        return this;
    }
    
    delete() {
        const result = super.delete();
        if (this.#isDigitalSignature !== undefined) {
            this.#isDigitalSignature = null;
        }
        return result;
    }
    
    copy() {
        const copyInstance = Object.create(Object.getPrototypeOf(this));
        Object.setPrototypeOf(copyInstance, ElectronicMedicalRecord.prototype);
        
        copyInstance.patientName = this.patientName;
        copyInstance.diagnosis = this.diagnosis;
        copyInstance.lastVisitDate = new Date(this.lastVisitDate.getTime());
        copyInstance.isDigitalSignature = this.#isDigitalSignature;
        
        return copyInstance;
    }
    
    static clone(original) {
        if (!(original instanceof ElectronicMedicalRecord)) {
            throw new Error("Можно клонировать только экземпляры ElectronicMedicalRecord");
        }
        return new ElectronicMedicalRecord(
            original.patientName,
            original.diagnosis,
            new Date(original.lastVisitDate.getTime()),
            original.isDigitalSignature
        );
    }
}
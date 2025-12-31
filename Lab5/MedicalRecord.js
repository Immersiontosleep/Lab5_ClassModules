export class MedicalRecord {
    #patientName;
    #diagnosis;
    #lastVisitDate;

    static #instances = new Set();

    constructor(patientName = "", diagnosis = "", lastVisitDate = null) {
        this.#patientName = patientName;
        this.#diagnosis = diagnosis;
        this.#lastVisitDate = lastVisitDate || new Date();
        MedicalRecord.#instances.add(this);
    }

    get patientName() {
        return this.#patientName;
    }

    set patientName(newName) {
        if (typeof newName === 'string' && newName.trim() !== '') {
            this.#patientName = newName.trim();
        } else {
            throw new Error("Имя пациента должно быть непустой строкой");
        }
    }

    get diagnosis() {
        return this.#diagnosis;
    }

    set diagnosis(newDiagnosis) {
        if (typeof newDiagnosis === 'string') {
            this.#diagnosis = newDiagnosis;
        } else {
            throw new Error("Диагноз должен быть строкой");
        }
    }

    get lastVisitDate() {
        return this.#lastVisitDate;
    }

    set lastVisitDate(newDate) {
        if (newDate instanceof Date && !isNaN(newDate)) {
            this.#lastVisitDate = newDate;
        } else {
            throw new Error("Дата должна быть корректным объектом Date");
        }
    }

    show() {
        console.log("Медицинская карта:");
        console.log(`Пациент: ${this.#patientName}`);
        console.log(`Диагноз: ${this.#diagnosis}`);
        console.log(`Последний визит: ${this.#lastVisitDate.toLocaleDateString()}`);
        return this;
    }

    delete() {
        MedicalRecord.#instances.delete(this);
        Object.keys(this).forEach(key => {
            if (this[key] !== undefined) {
                this[key] = null;
            }
        });
        return null;
    }

    copy() {
        return this;
    }

    #updateDiagnosis() {
        const currentDate = new Date();
        const monthsSinceLastVisit = (currentDate.getFullYear() - this.#lastVisitDate.getFullYear()) * 12 +
            (currentDate.getMonth() - this.#lastVisitDate.getMonth());

        if (monthsSinceLastVisit > 6 && this.#diagnosis.includes("хронический")) {
            this.#diagnosis = "Требуется повторное обследование: " + this.#diagnosis;
            this.#lastVisitDate = currentDate;
            return true;
        }
        return false;
    }

    updateIfNeeded() {
        return this.#updateDiagnosis();
    }

    static clone(original) {
        if (!(original instanceof MedicalRecord)) {
            throw new Error("Можно клонировать только экземпляры MedicalRecord");
        }
        return new MedicalRecord(
            original.patientName,
            original.diagnosis,
            new Date(original.lastVisitDate.getTime())
        );
    }
}
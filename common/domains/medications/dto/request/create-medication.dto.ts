export class CreateMedicationDto {
  readonly name: string;
  readonly rxcui: string | null;
  readonly dosage: string;
  readonly frequencyHours: number;
  readonly startsOn: string;
  readonly endsOn: string | null;

  constructor(data: {
    name: string;
    rxcui: string | null;
    dosage: string;
    frequencyHours: number;
    startsOn: string;
    endsOn: string | null;
  }) {
    this.name = data.name;
    this.rxcui = data.rxcui;
    this.dosage = data.dosage;
    this.frequencyHours = data.frequencyHours;
    this.startsOn = data.startsOn;
    this.endsOn = data.endsOn;
  }
}

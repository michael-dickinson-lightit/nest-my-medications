import { Injectable } from '@nestjs/common';
import { Command, CommandRunner } from 'nest-commander';
import { CreateMedicationAction } from '@common/domains/medications/actions/create-medication.action';
import { Medication } from '@common/domains/medications/domain/medication.entity';
import { CreateMedicationDto } from '@common/domains/medications/dto/request/create-medication.dto';
import { CreateUserAction } from '@common/domains/users/actions/create-user.action';
import { Role } from '@common/domains/users/domain/role.enum';
import { User } from '@common/domains/users/domain/user.entity';
import { CreateUserDto } from '@common/domains/users/dto/request/create-user.dto';

const DEMO_PASSWORD = 'Password123!';

const DEMO_PATIENT = {
  name: 'Seed Patient',
  email: 'seed.patient@example.com',
};

const DEMO_ADMIN = {
  name: 'Seed Admin',
  email: 'seed.admin@example.com',
};

const DEMO_MEDICATIONS = [
  {
    name: 'Amoxicillin',
    dosage: '500 mg',
    frequencyHours: 8,
    startsOn: '2026-03-01',
    endsOn: '2026-03-10',
    rxcui: '723',
  },
  {
    name: 'Amoxicillin',
    dosage: '875 mg',
    frequencyHours: 12,
    startsOn: '2026-12-01',
    endsOn: null,
    rxcui: '723',
  },
  {
    name: 'Ibuprofen',
    dosage: '400 mg',
    frequencyHours: 8,
    startsOn: '2026-11-20',
    endsOn: '2027-01-15',
    rxcui: '5640',
  },
  {
    name: 'Loratadine',
    dosage: '10 mg',
    frequencyHours: 24,
    startsOn: '2026-09-01',
    endsOn: null,
    rxcui: '28889',
  },
  {
    name: 'Omeprazole',
    dosage: '20 mg',
    frequencyHours: 24,
    startsOn: '2026-06-01',
    endsOn: '2026-08-31',
    rxcui: '7646',
  },
  {
    name: 'Metformin',
    dosage: '850 mg',
    frequencyHours: 12,
    startsOn: '2026-01-10',
    endsOn: null,
    rxcui: '6809',
  },
  {
    name: 'Paracetamol',
    dosage: '1 g',
    frequencyHours: 6,
    startsOn: '2026-10-05',
    endsOn: '2026-10-09',
    rxcui: null,
  },
  {
    name: 'Vitamin D3',
    dosage: '1000 IU',
    frequencyHours: 24,
    startsOn: '2026-02-01',
    endsOn: null,
    rxcui: null,
  },
  {
    name: 'Cetirizine',
    dosage: '10 mg',
    frequencyHours: 24,
    startsOn: '2026-04-15',
    endsOn: '2026-05-30',
    rxcui: '20610',
  },
  {
    name: 'Atorvastatin',
    dosage: '20 mg',
    frequencyHours: 24,
    startsOn: '2026-07-01',
    endsOn: null,
    rxcui: '83367',
  },
  {
    name: 'Prednisone',
    dosage: '5 mg',
    frequencyHours: 24,
    startsOn: '2026-05-01',
    endsOn: '2026-05-07',
    rxcui: '8640',
  },
  {
    name: 'Melatonin',
    dosage: '3 mg',
    frequencyHours: 24,
    startsOn: '2026-11-01',
    endsOn: null,
    rxcui: null,
  },
];

@Command({
  name: 'seed:medications',
  description: 'Create a demo patient with fake medications and a demo admin',
})
@Injectable()
export class SeedMedicationsCommand extends CommandRunner {
  constructor(
    private readonly createUserAction: CreateUserAction,
    private readonly createMedicationAction: CreateMedicationAction,
  ) {
    super();
  }

  async run(): Promise<void> {
    const patient = await this.findOrCreateUser(DEMO_PATIENT);
    const admin = await this.findOrCreateUser(DEMO_ADMIN);

    if (admin.role !== Role.Admin) {
      admin.role = Role.Admin;
      await admin.save();
    }

    let created = 0;

    for (const medication of DEMO_MEDICATIONS) {
      const alreadySeeded = await Medication.existsBy({
        user_id: patient.id,
        name: medication.name,
        starts_on: medication.startsOn,
      });

      if (alreadySeeded) {
        continue;
      }

      await this.createMedicationAction.execute(
        patient.id,
        new CreateMedicationDto(medication),
        { sendReminder: false },
      );
      created++;
    }

    console.log(
      `Demo patient ${patient.id} and demo admin ${admin.id} ready. ${created} medications created.`,
    );
  }

  private async findOrCreateUser(data: {
    name: string;
    email: string;
  }): Promise<User> {
    const existing = await User.findOneBy({ email: data.email });

    if (existing) {
      return existing;
    }

    return this.createUserAction.execute(
      new CreateUserDto({ ...data, password: DEMO_PASSWORD }),
    );
  }
}

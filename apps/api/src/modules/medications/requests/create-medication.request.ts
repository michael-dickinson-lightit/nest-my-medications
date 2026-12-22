import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { CreateMedicationDto } from '@common/domains/medications/dto/request/create-medication.dto';
import { IsOnOrAfter } from '@api/validators/is-on-or-after.validator';

export class CreateMedicationRequest {
  @IsString()
  @Length(2, 100)
  name: string;

  @IsOptional()
  @IsString()
  rxcui?: string;

  @IsString()
  @IsNotEmpty()
  dosage: string;

  @IsInt()
  @Min(1)
  @Max(24)
  frequency_hours: number;

  @IsDateString({ strict: true })
  starts_on: string;

  @IsOptional()
  @IsDateString({ strict: true })
  @IsOnOrAfter('starts_on')
  ends_on?: string;

  toDto(): CreateMedicationDto {
    return new CreateMedicationDto({
      name: this.name,
      rxcui: this.rxcui ?? null,
      dosage: this.dosage,
      frequencyHours: this.frequency_hours,
      startsOn: this.starts_on,
      endsOn: this.ends_on ?? null,
    });
  }
}

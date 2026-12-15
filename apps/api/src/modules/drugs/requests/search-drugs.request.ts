import { IsString, MinLength } from 'class-validator';

export class SearchDrugsRequest {
  @IsString()
  @MinLength(3)
  name: string;
}

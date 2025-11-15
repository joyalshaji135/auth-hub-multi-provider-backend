import { Role } from '@src/constants/development.enum';
export interface userDto {
  _id: string;
  email: string;
  password: string;
  name: string;
  role: Role;
}

import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
// import { PartialType } from '@nestjs/mapped-types';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;
}

export class UpdateUserDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsEmail()
  @IsOptional()
  email: string;
}

// export class UpdteUserDto extends PartialType(CreateUserDto) {}

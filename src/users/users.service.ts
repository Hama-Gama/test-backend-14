import { Injectable } from '@nestjs/common';
import { CreateUserDTO } from './create-user-dto';
import { SignupResponse } from './user';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UsersService {
	constructor(private prisma: PrismaService) {}

  async signup(payload: CreateUserDTO): Promise<SignupResponse> {
		// save the user password in encrypted - bcypt.js
		const hash = await this.encryptPassword(payload.password, 10);
		// save the user in the db
		payload.password = hash;
		// return id and email
	  return await this.prisma.user.create({
			data: payload,
			select: {
				email: true,
				id: true,
			},
		});
	}

	async encryptPassword(plainText, saltRounds){
		return await bcrypt.hash(plainText, saltRounds);
	}
}

import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaModule } from 'src/prisma/prisma.module';
import { JwtStrategy } from './strategies/jwt.strategy';
@Module({
  imports:[
    PassportModule,
    PrismaModule,
    JwtModule.register({
      secret: 'Tres tristes trigues tragaban trigo en un trigal',
      signOptions: {expiresIn: '1h'}, 
    }),

  ],
 
 
  providers: [AuthService,JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService]

})
export class AuthModule {}

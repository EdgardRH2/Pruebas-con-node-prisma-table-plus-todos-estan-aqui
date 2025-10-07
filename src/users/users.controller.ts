import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { AuthService } from 'src/auth/auth.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService,private readonly authService: AuthService) {}

  @Post()
   @UseGuards(JwtAuthGuard)
  async create(@Body() createUserDto: CreateUserDto) {
    const datosGuardar: any = {...createUserDto} 
    
    if(createUserDto.password){

      datosGuardar.password = await this.authService.hashearpassword(createUserDto.password);
    }
    return this.usersService.create(datosGuardar);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
   @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  @Patch(':id')
   @UseGuards(JwtAuthGuard)
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    const datosActua: any = {...updateUserDto}

  
    
    if(updateUserDto.password){

      datosActua.password = await this.authService.hashearpassword(updateUserDto.password);
    }
    

    return this.usersService.update(+id, datosActua);

  }

  @Delete(':id')
   @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}

import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { ApiBody } from '@nestjs/swagger';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

// "  @Post()
//   create(@Body() user: Partial<User>) {
//     return this.usersService.create(user);
//   }"
@ApiBody({
  schema: {
    type: 'object',
    properties: {
      name:  { type: 'string' },
      email: { type: 'string' },
     // age:   { type: 'number' }
    },
    required: ['name', 'email']
  }
})
@Post()
create(@Body() body: any) {
  return this.usersService.create(body);
}


  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.usersService.findOne(Number(id));
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() user: Partial<User>) {
    return this.usersService.update(Number(id), user);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.usersService.remove(Number(id));
  }
}

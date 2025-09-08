import { Controller, Get } from '@nestjs/common';
import { ExampleService } from './example.service';
import { ApiTags } from '@nestjs/swagger';
import { Public } from '../../decorators/auth.decorator';

@ApiTags('example')
@Controller('example')
export class ExampleController {
  constructor(private readonly exampleService: ExampleService) {}

  @Public()
  @Get('')
  sayHi() {
    return this.exampleService.sayHi();
  }

  @Public()
  @Get('users')
  getAllUsers() {
    return this.exampleService.getAllUsers();
  }
}

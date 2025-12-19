import { Controller, Get, NotImplementedException } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get("hello")
  getHello(): string {
    return this.appService.getHello();
  }


  @Get("users")
  async getUsers(): Promise<{ id: number; name: string }[]> {
    throw new NotImplementedException("Not implemented");
    return await this.appService.getUsers();
  }
}

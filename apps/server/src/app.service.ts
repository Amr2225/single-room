import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }


  async getUsers(): Promise<{ id: number; name: string }[]> {
    await new Promise(resolve => setTimeout(resolve, 3000));

    return [
      {
        id: 1,
        name: 'John Doe',
      },
      {
        id: 2,
        name: 'amr',
      },
    ]
  }
}

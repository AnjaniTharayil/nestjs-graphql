import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  private users: { id: number; name: string }[] = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
  ];

  getUsers(): { id: number; name: string }[] {
    return this.users;
  }

  getUser(id: number): { id: number; name: string } | undefined {
    return this.users.find((u) => u.id === id);
  }

  addUser(name: string): { id: number; name: string } {
    const id =
      this.users.length > 0 ? Math.max(...this.users.map((u) => u.id)) + 1 : 1;
    const user = { id, name };
    console.log('Adding user:', user);
    this.users.push(user);
    return user;
  }

  deleteUser(id: number): boolean {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}

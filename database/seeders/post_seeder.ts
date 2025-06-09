import Post from "#models/post";
import User from "#models/user";
import { BaseSeeder } from "@adonisjs/lucid/seeders";
import { faker } from "@faker-js/faker";

export default class extends BaseSeeder {
  async run() {
    const users = await User.all();

    for (let i = 0; i < 20; i++) {
      const user = faker.helpers.arrayElement(users);

      await Post.create({
        title: faker.lorem.sentence(),
        city: faker.location.city(),
        price: faker.number.int({ min: 50000, max: 1000000 }),
        propertyType: faker.helpers.arrayElement(["appartement", "maison"]),
        userId: user.id,
        avatarUrl: null,
      });
    }
  }
}

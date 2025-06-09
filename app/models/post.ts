import { DateTime } from "luxon";
import { BaseModel, belongsTo, column, manyToMany } from "@adonisjs/lucid/orm";
import User from "#models/user";
import type { BelongsTo, ManyToMany } from "@adonisjs/lucid/types/relations";

export default class Post extends BaseModel {
  @column({ isPrimary: true })
  declare id: number;

  @column()
  declare userId: number;

  @column()
  declare title: string;

  @column()
  declare city: string;

  @column()
  declare price: number;

  @column()
  declare propertyType: "appartement" | "maison";

  @column()
  declare avatarUrl: string | null;

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime;

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime;

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>;

  @manyToMany(() => User, {
    pivotTable: "favorites",
  })
  declare favorites: ManyToMany<typeof User>;
}

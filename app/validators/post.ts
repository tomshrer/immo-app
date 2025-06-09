import vine from "@vinejs/vine";

export const postPaginateValidator = vine.compile(
  vine.object({
    page: vine.number().positive().optional(),
    perPage: vine.number().range([5, 50]).optional(),
  }),
);

export const createPostValidator = vine.compile(
  vine.object({
    title: vine.string().trim().minLength(4).maxLength(256),
    city: vine.string().trim(),
    avatar: vine.file({
      size: "2mb",
      extnames: ["jpg", "png", "pdf"],
    }),
  }),
);

import { z } from "zod";

export const basicInfoSchema = z
  .object({
    fishing_date: z.string().min(1, "Informe a data da pesca"),
    start_time: z.string().min(1, "Informe o horário de saída"),
    return_time: z.string().min(1, "Informe o horário de retorno"),
  })
  .refine((data) => data.return_time >= data.start_time, {
    message: "O horário de retorno não pode ser anterior ao de saída",
    path: ["return_time"],
  })
  .refine(
    (data) => new Date(data.fishing_date).getTime() <= Date.now(),
    {
      message: "A data da pesca não pode ser futura",
      path: ["fishing_date"],
    }
  );

export type BasicInfoFormData = z.infer<typeof basicInfoSchema>;

export const locationSchema = z.object({
  fk_type_location_id: z
    .number({ invalid_type_error: "Selecione o local de pesca" })
    .int(),
  fk_municipality_ibge_code: z.string().min(1, "Selecione o município"),
  fk_fishing_method_id: z
    .number({ invalid_type_error: "Selecione o método de pesca" })
    .int(),
});

export type LocationFormData = z.infer<typeof locationSchema>;

export const speciesCaughtSchema = z.object({
  fk_species_id: z.number({
    invalid_type_error: "Selecione a espécie",
  }),
  unit_measure: z.string().min(1, "Informe a unidade de medida"),
  quantity: z.coerce.number().positive("Quantidade deve ser maior que zero"),
  unit_value: z.coerce
    .number()
    .nonnegative("Valor não pode ser negativo")
    .optional()
    .default(0),
  commercialized: z.boolean().default(false),
});

export type SpeciesCaughtFormData = z.infer<typeof speciesCaughtSchema>;

export const catchResultSchema = z.object({
  species: z.array(speciesCaughtSchema).min(1, "Adicione ao menos uma espécie"),
});

export type CatchResultFormData = z.infer<typeof catchResultSchema>;

export const targetGroupSchema = z.object({
  target_group_ids: z
    .array(z.number())
    .min(1, "Selecione ao menos um grupo-alvo"),
});

export type TargetGroupFormData = z.infer<typeof targetGroupSchema>;

export const commercializationSchema = z.object({
  had_commercialization: z.boolean().default(false),
  fk_municipality_ibge_code: z.string().optional(),
  total_value: z.coerce.number().nonnegative().optional(),
  buyer_type_ids: z.array(z.number()).default([]),
});

export type CommercializationFormData = z.infer<typeof commercializationSchema>;

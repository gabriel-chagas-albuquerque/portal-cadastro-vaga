import { z } from 'zod';

export const jobSchema = z.object({
  title: z.string()
    .min(5, { message: 'O título deve ter no mínimo 5 caracteres' }),
  company: z.string()
    .min(2, { message: 'O nome da empresa é obrigatório' }),
  salary: z.coerce.number({ invalid_type_error: 'Informe um valor numérico' })
    .positive({ message: 'O salário deve ser maior que zero' }),
  requirements: z.array(
    z.object({
      value: z.string().min(2, { message: 'O requisito não pode estar vazio' })
    })
  ).min(1, { message: 'Adicione pelo menos um requisito' })
});

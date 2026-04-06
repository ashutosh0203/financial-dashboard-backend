const { z } = require('zod');

const updateUserSchema = z.object({
  name: z.string().min(2).optional(),
  role: z.enum(['viewer', 'analyst', 'admin']).optional(),
  isActive: z.boolean().optional(),
}).strict(); // rejects any extra fields

module.exports = { updateUserSchema };
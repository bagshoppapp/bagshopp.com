'use server';

import * as z from 'zod';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10).max(500),
});

export async function handleFormSubmission(prevState: any, formData: FormData) {
  try {
    const validatedFields = formSchema.safeParse({
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Por favor, corrige los errores en el formulario.',
        success: false,
      };
    }
    
    // Here you would typically send an email, save to a database, etc.
    // For this example, we'll just log the data and simulate a delay.
    console.log('Form data received:', validatedFields.data);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      message: 'Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.',
      success: true,
    };
  } catch (error) {
    console.error('Form submission error:', error);
    return {
      message: 'Ocurrió un error inesperado. Por favor, intenta de nuevo.',
      success: false,
    };
  }
}

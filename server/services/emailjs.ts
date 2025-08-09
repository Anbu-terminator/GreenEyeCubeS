import axios from 'axios';

export async function sendRainAlert(email: string, message: string) {
  // EmailJS configuration - these should be environment variables
  const serviceId = process.env.EMAILJS_SERVICE_ID || 'default_service';
  const templateId = process.env.EMAILJS_TEMPLATE_ID || 'template_rain_alert';
  const userId = process.env.EMAILJS_USER_ID || 'default_user';
  
  try {
    const response = await axios.post(
      'https://api.emailjs.com/api/v1.0/email/send',
      {
        service_id: serviceId,
        template_id: templateId,
        user_id: userId,
        template_params: {
          to_email: email,
          subject: 'Rain Alert - Green Eye Cube',
          message: message,
          from_name: 'Green Eye Cube Dashboard'
        }
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return { success: true, data: response.data };
  } catch (error) {
    console.error('EmailJS API Error:', error);
    throw new Error('Failed to send email alert');
  }
}

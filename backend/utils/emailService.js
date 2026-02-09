const nodemailer = require('nodemailer');
const { getPool } = require('../config/database');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendNewJobNotification = async (job) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log('⚠️ Email notifications disabled: SMTP credentials not configured');
    return;
  }

  try {
    const pool = getPool();
    const [subscribers] = await pool.query('SELECT email FROM email_subscribers');

    if (subscribers.length === 0) {
      console.log('No subscribers to notify');
      return;
    }

    const emailPromises = subscribers.map(subscriber => {
      const mailOptions = {
        from: process.env.SMTP_USER,
        to: subscriber.email,
        subject: `New Job Alert: ${job.title}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #0F172A;">New Government Job Posted!</h2>
            <div style="background: #F8FAFC; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #DC2626; margin-top: 0;">${job.title}</h3>
              <p><strong>Organization:</strong> ${job.organization}</p>
              ${job.post_name ? `<p><strong>Post:</strong> ${job.post_name}</p>` : ''}
              ${job.total_vacancies ? `<p><strong>Vacancies:</strong> ${job.total_vacancies}</p>` : ''}
              ${job.application_end_date ? `<p><strong>Last Date:</strong> ${new Date(job.application_end_date).toLocaleDateString()}</p>` : ''}
              <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/jobs/${job.id}" 
                 style="display: inline-block; background: #DC2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 10px;">
                View Details
              </a>
            </div>
            <p style="color: #64748B; font-size: 12px;">You're receiving this because you subscribed to SarkariPortal job alerts.</p>
          </div>
        `
      };

      return transporter.sendMail(mailOptions);
    });

    await Promise.all(emailPromises);
    console.log(`✅ Sent job notifications to ${subscribers.length} subscribers`);
  } catch (error) {
    console.error('Email notification error:', error);
    throw error;
  }
};

module.exports = { sendNewJobNotification };
const sgMail = require('@sendgrid/mail');
const ErrorHandler = require('./errorHandler');

// Initialize SendGrid API Key
const initializeSendGrid = () => {
    const apiKey = process.env.SENDGRID_API_KEY;
    
    if (!apiKey || !apiKey.startsWith('SG.')) {
        console.warn('WARNING: SendGrid API key is not configured or invalid. Email functionality will be disabled.');
        console.warn('Please set SENDGRID_API_KEY in config/config.env with a valid SendGrid API key starting with "SG."');
        return false;
    }
    
    sgMail.setApiKey(apiKey);
    return true;
};

const sendEmail = async (options) => {
    try {
        // Check if SendGrid is properly configured
        if (!process.env.SENDGRID_API_KEY || !process.env.SENDGRID_API_KEY.startsWith('SG.')) {
            console.error('SendGrid API key is not available or invalid');
            throw new ErrorHandler('Email service is not configured. Please contact support.', 500);
        }

        const msg = {
            to: options.email,
            from: process.env.SENDGRID_MAIL,
            templateId: options.templateId,
            dynamic_template_data: options.data,
        };

        await sgMail.send(msg);
        console.log('Email sent successfully');
    } catch (error) {
        console.error('Email sending error:', error.message);
        throw new ErrorHandler(error.message || 'Failed to send email', 500);
    }
};

// Initialize on module load
initializeSendGrid();

module.exports = sendEmail;
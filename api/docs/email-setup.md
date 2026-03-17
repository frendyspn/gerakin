# Email Setup for cPanel Shared Hosting

## Overview
This document explains how to properly configure email functionality for the Pramuka application on cPanel shared hosting.

## Current Configuration
The application uses a `MAIL_DRIVER` setting that can be set to:
- `mail` - Uses PHP's built-in `mail()` function (default for cPanel)
- `smtp` - Uses SMTP configuration (for external email services like Gmail, Outlook, etc.)
- `log` - Logs emails to a file instead of sending them (useful for development)

## Setting Up Email on cPanel

### 1. Default Method (Recommended for cPanel)
The application is already configured to use the `mail` driver by default, which should work with most cPanel configurations.

### 2. Using cPanel's Email Accounts
1. Create an email account in cPanel (e.g., noreply@yourdomain.com)
2. Update your `.env` file:
   ```
   MAIN_EMAIL_FALLBACK=noreply@yourdomain.com
   ```

### 3. Using SMTP (Alternative Method)
If the default `mail()` function doesn't work, you can configure SMTP in your `.env` file:

For Gmail:
```
MAIL_DRIVER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_ENCRYPTION=tls
```

For cPanel SMTP:
```
MAIL_DRIVER=smtp
MAIL_HOST=localhost
MAIL_PORT=587
MAIL_USERNAME=your-email@yourdomain.com
MAIL_PASSWORD=your-email-password
MAIL_ENCRYPTION=tls
```

### 4. Important Considerations for cPanel

#### SPF and DKIM Records
To improve email deliverability:
1. Go to your cPanel "Email Deliverability" section
2. Follow the recommendations to set up proper SPF and DKIM records
3. These records help prevent your emails from being marked as spam

#### Domain Reputation
- Make sure your domain isn't blacklisted
- Monitor your email sending reputation
- Use a dedicated "noreply" email address for system emails

## Troubleshooting

### 1. Emails Not Being Sent
- Check your `.env` settings
- Verify that your hosting provider allows sending emails
- Check if your domain has proper DNS records

### 2. Emails Going to Spam
- Ensure SPF and DKIM records are properly configured
- Use a proper "From" address from your domain
- Check that your content doesn't trigger spam filters

### 3. Error Messages
Check the application logs at `storage/logs/mail.log` for any error messages.

## Testing Email Configuration

1. Update your `.env` file with the appropriate settings
2. Restart your application after making changes to `.env`
3. Try registering a new user to test verification emails
4. Check your configured email account for incoming messages
5. Monitor your application logs for any errors
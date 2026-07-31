export const VERIFICATION_EMAIL_TEMPLATE = ({ verificationToken, name }) => {
  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Verify Your Email - BUKLawReport</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            line-height: 1.6;
            color: #2c3e50;
            background: #f8fafc;
            padding: 20px;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }
        
        .email-header {
            background: linear-gradient(135deg, #1a237e 0%, #283593 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
        }
        
        .logo {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 10px;
            font-family: 'Playfair Display', serif;
        }
        
        .tagline {
            font-size: 1rem;
            opacity: 0.9;
            font-weight: 400;
        }
        
        .email-content {
            padding: 40px 30px;
        }
        
        .greeting {
            font-size: 1.5rem;
            color: #1a237e;
            margin-bottom: 20px;
            font-weight: 600;
        }
        
        .message {
            color: #5d6d7e;
            margin-bottom: 30px;
            font-size: 1rem;
            line-height: 1.7;
        }
        
        .verification-box {
            background: #f8f9fa;
            border: 2px dashed #e8eaf6;
            border-radius: 8px;
            padding: 25px;
            text-align: center;
            margin: 30px 0;
        }
        
        .verification-code {
            font-size: 2.5rem;
            font-weight: 700;
            color: #1a237e;
            letter-spacing: 8px;
            margin: 20px 0;
            font-family: 'Monaco', 'Consolas', monospace;
        }
        
        .verification-button {
            display: inline-block;
            background: #1a237e;
            color: white;
            text-decoration: none;
            padding: 15px 40px;
            border-radius: 8px;
            font-weight: 600;
            font-size: 1.1rem;
            margin: 20px 0;
            transition: all 0.3s ease;
        }
        
        .verification-button:hover {
            background: #283593;
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(26, 35, 126, 0.3);
        }
        
        .verification-link {
            word-break: break-all;
            color: #1a237e;
            text-decoration: none;
            font-weight: 500;
        }
        
        .help-text {
            color: #7f8c8d;
            font-size: 0.9rem;
            margin-top: 20px;
            line-height: 1.5;
        }
        
        .security-notice {
            background: #fff3cd;
            border: 1px solid #ffeaa7;
            border-radius: 6px;
            padding: 15px;
            margin: 25px 0;
            color: #856404;
            font-size: 0.9rem;
        }
        
        .steps {
            margin: 25px 0;
        }
        
        .step {
            display: flex;
            align-items: flex-start;
            margin-bottom: 15px;
        }
        
        .step-number {
            background: #1a237e;
            color: white;
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            font-weight: 600;
            margin-right: 15px;
            flex-shrink: 0;
        }
        
        .step-text {
            color: #5d6d7e;
            line-height: 1.5;
        }
        
        .email-footer {
            background: #1e293b;
            color: #cbd5e1;
            padding: 30px;
            text-align: center;
            font-size: 0.9rem;
        }
        
        .footer-links {
            margin: 20px 0;
        }
        
        .footer-links a {
            color: #e8eaf6;
            text-decoration: none;
            margin: 0 10px;
            transition: color 0.3s ease;
        }
        
        .footer-links a:hover {
            color: white;
        }
        
        .copyright {
            margin-top: 20px;
            color: #94a3b8;
            font-size: 0.8rem;
        }
        
        @media (max-width: 600px) {
            body {
                padding: 10px;
            }
            
            .email-header {
                padding: 30px 20px;
            }
            
            .email-content {
                padding: 30px 20px;
            }
            
            .verification-code {
                font-size: 2rem;
                letter-spacing: 4px;
            }
            
            .verification-button {
                padding: 12px 30px;
                font-size: 1rem;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header -->
        <div class="email-header">
            <div class="logo">BUKLawReport</div>
            <div class="tagline">Legal Excellence & Integrity</div>
        </div>
        
        <!-- Content -->
        <div class="email-content">
            <h1 class="greeting">Verify Your Email Address</h1>
            
            <p class="message">
                Hello <strong>${name}</strong>,<br><br>
                Welcome to BUKLawReport! To complete your registration and start accessing 
                our comprehensive legal research platform, please verify your email address.
            </p>
            
            <div class="verification-box">
                <p style="color: #5d6d7e; margin-bottom: 15px;">Your verification code:</p>
                <div class="verification-code" id="verificationCode">
                    ${verificationToken}
                </div>
                <p style="color: #7f8c8d; font-size: 0.9rem;">
                    This code will expire in 24 hours
                </p>
            </div>
            
            
            <div class="security-notice">
                <strong>Security Notice:</strong> This verification link is unique to your account. 
                Do not share it with anyone. BUKLawReport will never ask for your password 
                or verification codes via email.
            </div>
            
            <div class="steps">
                
                <div class="step">
                    <div class="step-number">1</div>
                    <div class="step-text">Complete your profile setup</div>
                </div>
                <div class="step">
                    <div class="step-number">2</div>
                    <div class="step-text">Start exploring legal cases and creating reports</div>
                </div>
            </div>
            
            <p class="message">
                If you did not create an account with BUKLawReport, please ignore this email 
                or contact our support team if you have concerns.
            </p>
        </div>
        
        <!-- Footer -->
        <div class="email-footer">
            <div class="footer-links">
                <a href="#">Help Center</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Contact Support</a>
            </div>
            <div class="copyright">
                &copy; 2024 BUKLawReport. All rights reserved.<br>
                123 Legal Avenue, Court District, 10001
            </div>
        </div>
    </div>
</body>
</html>
  `;
};

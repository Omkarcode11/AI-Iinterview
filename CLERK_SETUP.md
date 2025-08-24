# Clerk Authentication Setup Guide

## Environment Variables

Create a `.env.local` file in your project root with the following variables:

```bash
# Clerk Authentication Configuration
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_secret_key_here

# Clerk URLs (these are the defaults)
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

## Getting Your Clerk Keys

1. Go to [dashboard.clerk.com](https://dashboard.clerk.com/)
2. Create a new application or select an existing one
3. Go to **API Keys** in the sidebar
4. Copy your **Publishable Key** and **Secret Key**

## OAuth Configuration (Google Authentication)

### 1. Enable Google OAuth in Clerk Dashboard

1. In your Clerk dashboard, go to **User & Authentication** → **Social Connections**
2. Click on **Google**
3. Enable Google OAuth
4. Add your Google OAuth credentials:
   - **Client ID**: Your Google OAuth client ID
   - **Client Secret**: Your Google OAuth client secret

### 2. Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google+ API** and **Google OAuth2 API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client IDs**
5. Set **Application Type** to **Web application**
6. Add **Authorized redirect URIs**:
   ```
   https://your-domain.clerk.accounts.dev/oauth_callback
   http://localhost:3000/sso-callback
   ```
7. Copy the **Client ID** and **Client Secret** to Clerk dashboard

### 3. Environment Configuration

Make sure your `.env.local` includes the OAuth redirect URLs:

```bash
# OAuth Redirect URLs
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

## Testing the Setup

1. **Start your development server:**
   ```bash
   npm run dev
   ```

2. **Test the flow:**
   - Go to `/sign-in`
   - Click "Continue with Google"
   - Complete Google OAuth
   - Should redirect to `/dashboard`

## Troubleshooting

### Issue: Stuck on SSO Callback
- Check that your Google OAuth redirect URIs are correct
- Ensure Clerk environment variables are set
- Verify the SSO callback route exists (`/sso-callback`)

### Issue: Not Redirecting to Dashboard
- Check Clerk dashboard OAuth settings
- Verify `afterSignInUrl` and `afterSignUpUrl` are set to `/dashboard`
- Ensure middleware allows SSO callback routes

### Issue: Authentication Errors
- Verify your Clerk keys are correct
- Check that your domain is whitelisted in Clerk
- Ensure Google OAuth is properly configured

## Security Notes

- Never commit `.env.local` to version control
- Use different keys for development and production
- Regularly rotate your Clerk secret keys
- Monitor authentication logs in Clerk dashboard

## Production Deployment

When deploying to production:

1. Update Google OAuth redirect URIs to include your production domain
2. Use production Clerk keys
3. Update environment variables in your hosting platform
4. Test the complete OAuth flow in production

## Support

If you continue to have issues:
1. Check Clerk's [documentation](https://clerk.com/docs)
2. Review Clerk's [OAuth guide](https://clerk.com/docs/authentication/social-connections)
3. Check Clerk's [troubleshooting section](https://clerk.com/docs/troubleshooting)

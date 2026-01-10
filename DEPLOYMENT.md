# Deployment Guide - Greendzine Vehicle Dashboard

## Prerequisites
- GitHub account (repository must be PRIVATE)
- Vercel account
- MongoDB Atlas account

## Step-by-Step Deployment

### 1. MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account or login
3. Click "Build a Database" → Choose "FREE" tier (M0)
4. Select cloud provider and region
5. Create cluster (takes 3-5 minutes)

#### Create Database User
1. Go to "Database Access"
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Set username and strong password
5. Set role to "Read and write to any database"
6. Click "Add User"

#### Whitelist IP Address
1. Go to "Network Access"
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add your server's IP
5. Click "Confirm"

#### Get Connection String
1. Go to "Database" → Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your database user password
5. Add `/vehicleDashboard` after the host and before `?`

Example:
```
mongodb+srv://username:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/vehicleDashboard?retryWrites=true&w=majority
```

### 2. Push to GitHub (PRIVATE Repository)

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Complete vehicle dashboard implementation"

# Create PRIVATE repository on GitHub
# Go to github.com → New Repository → Make it PRIVATE

# Add remote
git remote add origin https://github.com/YOUR_USERNAME/greendzine-vehicle-dashboard.git

# Push
git push -u origin main
```

#### Share Repository with Evaluator
1. Go to repository Settings → Collaborators
2. Click "Add people"
3. Add: **tejas.vinay@greendzine.in**
4. Send invitation

### 3. Deploy to Vercel

#### Option A: Vercel Dashboard (Recommended)

1. Go to https://vercel.com
2. Sign up/Login (use GitHub account)
3. Click "New Project"
4. Import your GitHub repository
5. Configure project:
   - Framework Preset: Vite
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`

6. **Add Environment Variables**:
   Click "Environment Variables" and add:
   
   | Name | Value |
   |------|-------|
   | `MONGODB_URI` | Your MongoDB connection string |
   | `JWT_SECRET` | Any random secure string (e.g., `moptro_secret_key_2025`) |

7. Click "Deploy"
8. Wait 2-3 minutes for deployment
9. Your site will be live at: `https://your-project-name.vercel.app`

#### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name: greendzine-vehicle-dashboard
# - Directory: ./
# - Modify settings? No

# Add environment variables
vercel env add MONGODB_URI
# Paste your MongoDB connection string

vercel env add JWT_SECRET
# Enter your secret key

# Deploy to production
vercel --prod
```

### 4. Verify Deployment

1. Visit your Vercel URL
2. Test Sign Up:
   - Go to Sign Up page
   - Create account with email and password
   - Should redirect to dashboard
3. Test Login:
   - Logout
   - Login with same credentials
   - Should see dashboard with all components
4. Test Dashboard Features:
   - Charts should be visible (NOT images)
   - All cards should display properly
   - Navigation should work

### 5. Test API Endpoints

```bash
# Test signup
curl -X POST https://your-project.vercel.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass123"}'

# Test login
curl -X POST https://your-project.vercel.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"testpass123"}'

# Test vehicles (use token from login response)
curl https://your-project.vercel.app/api/vehicles \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### MongoDB Connection Failed
- Check if IP is whitelisted in MongoDB Atlas
- Verify connection string is correct
- Ensure password doesn't contain special characters (or URL encode them)
- Check database user has proper permissions

### Vercel Deployment Failed
- Check build logs in Vercel dashboard
- Verify all dependencies are in `package.json`
- Ensure environment variables are set
- Check `vercel.json` configuration

### Charts Not Displaying
- Open browser console (F12)
- Check for Chart.js errors
- Verify Chart.js is properly installed
- Clear browser cache and reload

### API 500 Errors
- Check Vercel function logs
- Verify MongoDB connection string in environment variables
- Ensure database is running in MongoDB Atlas
- Check serverless function timeout settings

## Production Checklist

- [ ] MongoDB Atlas cluster created and running
- [ ] Database user created with proper permissions
- [ ] IP whitelisted (0.0.0.0/0 for testing)
- [ ] Connection string obtained and working
- [ ] GitHub repository is PRIVATE
- [ ] Repository shared with tejas.vinay@greendzine.in
- [ ] Code pushed to GitHub
- [ ] Vercel project created
- [ ] Environment variables added to Vercel
- [ ] Deployment successful
- [ ] Sign Up tested and working
- [ ] Login tested and working
- [ ] Dashboard displays all components
- [ ] Charts are rendering (not images)
- [ ] Responsive on 1536x714 and 1280x603

## Environment Variables Reference

```env
# Frontend (prefix with VITE_)
VITE_API_URL=/api

# Backend (Vercel)
MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/vehicleDashboard?retryWrites=true&w=majority
JWT_SECRET=your_random_secret_key_here
```

## Support

For issues or questions:
- Email: tejas.vinay@greendzine.in
- Check Vercel deployment logs
- Review MongoDB Atlas metrics

## Important Notes

⚠️ **SECURITY REMINDERS:**
- Never commit `.env` file to GitHub
- Keep repository PRIVATE
- Use strong JWT_SECRET
- Don't share MongoDB credentials
- Whitelist specific IPs in production

✅ **ASSIGNMENT REQUIREMENTS:**
- Hash Router used ✓
- Chart.js for all charts ✓
- MongoDB Atlas for database ✓
- Vercel serverless functions ✓
- Adobe XD design followed ✓
- Responsive design implemented ✓

---

© 2025, Greendzine Technologies Pvt Ltd
